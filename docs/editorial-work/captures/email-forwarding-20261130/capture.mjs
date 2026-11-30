// Captures the forwarding setup step of the local app for the Help guide.
//   node capture.mjs <cookie-jar> <out-dir> <locale> <figure: address|gmail>
// Isolated headless Chrome (own profile, DevTools on 127.0.0.1 only), Display P3, DPR 2 with clip
// scale 2 (4x native density). The page is checked before and after the capture; a mismatch
// discards the file.
import { spawn } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const [jarPath, outDir, locale, figure, colorProfile = 'display-p3-d65'] = process.argv.slice(2)
const url = 'http://localhost:3192/demo-pro/settings/integrations/email/e9Z2LN51/inbound'
const port = 9549
const viewport = { width: 1440, height: 1000, deviceScaleFactor: 2, mobile: false }
const pad = 24

const profile = mkdtempSync(join(tmpdir(), 'ht-help-capture-'))
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${port}`, '--remote-debugging-address=127.0.0.1',
  `--user-data-dir=${profile}`, `--force-color-profile=${colorProfile}`, '--hide-scrollbars',
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', 'about:blank',
], { stdio: 'ignore' })

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function pageTarget() {
  for (let i = 0; i < 50; i++) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()
      const pages = targets.filter((t) => t.type === 'page')
      if (pages.length === 1) return pages[0]
    } catch {}
    await sleep(200)
  }
  throw new Error('no single page target on the debugging port')
}

let id = 0
const pending = new Map()
function connect(wsUrl) {
  const ws = new WebSocket(wsUrl)
  ws.onmessage = ({ data }) => {
    const message = JSON.parse(data)
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id)
      pending.delete(message.id)
      message.error ? reject(new Error(JSON.stringify(message.error))) : resolve(message.result)
    }
  }
  return new Promise((resolve) => { ws.onopen = () => resolve(ws) })
}
function send(ws, method, params = {}) {
  return new Promise((resolve, reject) => {
    const messageId = ++id
    pending.set(messageId, { resolve, reject })
    ws.send(JSON.stringify({ id: messageId, method, params }))
  })
}
async function evaluate(ws, expression) {
  const { result, exceptionDetails } = await send(ws, 'Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
  if (exceptionDetails) throw new Error(JSON.stringify(exceptionDetails))
  return result.value
}

// Netscape cookie jar from curl: domain, flag, path, secure, expiry, name, value.
function cookies() {
  return readFileSync(jarPath, 'utf8').split('\n')
    .map((line) => line.replace(/^#HttpOnly_/, ''))
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => line.split('\t'))
    .filter((fields) => fields.length >= 7)
    .map(([domain, , path, secure, , name, value]) => ({ name, value, domain, path, secure: secure === 'TRUE', url: 'http://localhost:3192' }))
}

const stateCheck = `(async () => {
  await document.fonts.ready
  await Promise.all([...document.images].map((img) => img.complete ? null : new Promise((r) => { img.onload = img.onerror = r })))
  const status = document.querySelector('[id^="inbound_status_"]')
  return {
    href: location.href, lang: document.documentElement.lang, title: document.title,
    width: innerWidth, height: innerHeight, dpr: devicePixelRatio, visualScale: visualViewport.scale,
    hasAddress: !!document.querySelector('dl'), hasStatus: !!status,
    gmailCard: !!status?.querySelector('dl a[target="_blank"]'),
  }
})()`

const clipExpression = `(() => {
  const dl = document.querySelector('dl')
  const status = document.querySelector('[id^="inbound_status_"]')
  // The wizard title, not the layout's logo heading: the heading whose text is the page title.
  const title = [...document.querySelectorAll('h1, h2')].find((el) => el.textContent.trim() === document.title.split(' - ')[0])
  const top = ${figure === 'address' ? 'title.getBoundingClientRect().top' : 'dl.getBoundingClientRect().top'} + scrollY
  const bottom = status.getBoundingClientRect().bottom + scrollY
  const left = dl.getBoundingClientRect().left
  const right = dl.getBoundingClientRect().right
  return { x: left - ${pad}, y: top - ${pad}, width: right - left + ${pad * 2}, height: bottom - top + ${pad * 2} }
})()`

try {
  const target = await pageTarget()
  const ws = await connect(target.webSocketDebuggerUrl)
  await send(ws, 'Network.enable')
  await send(ws, 'Network.setCookies', { cookies: cookies() })
  await send(ws, 'Emulation.setDeviceMetricsOverride', viewport)
  await send(ws, 'Page.enable')
  await send(ws, 'Page.navigate', { url })
  await sleep(4000)

  const before = await evaluate(ws, stateCheck)
  const expectGmail = figure === 'gmail'
  if (before.href !== url || before.lang !== locale || !before.hasAddress || !before.hasStatus || before.gmailCard !== expectGmail ||
      before.width !== viewport.width || before.dpr !== viewport.deviceScaleFactor) {
    throw new Error(`unexpected page state before capture: ${JSON.stringify(before)}`)
  }

  const clip = await evaluate(ws, clipExpression)
  // The crop must fit the viewport: captureBeyondViewport renders through a path that drops the
  // Display P3 color space (no ICC tag, unconverted colors).
  if (clip.y < 0 || clip.x < 0 || clip.y + clip.height > viewport.height || clip.x + clip.width > viewport.width) {
    throw new Error(`crop outside the viewport: ${JSON.stringify(clip)}`)
  }
  const { data } = await send(ws, 'Page.captureScreenshot', { format: 'png', clip: { ...clip, scale: 2 } })

  const after = await evaluate(ws, stateCheck)
  if (JSON.stringify(after) !== JSON.stringify(before)) throw new Error(`page changed during capture: ${JSON.stringify(after)}`)

  const suffix = colorProfile === 'display-p3-d65' ? '' : `-${colorProfile}`
  const file = join(outDir, `forwarding-${figure}-${locale}${suffix}.png`)
  writeFileSync(file, Buffer.from(data, 'base64'))
  console.log(JSON.stringify({ file, state: before, viewport, css_clip: clip, capture_scale: 2 }))
  ws.close()
} finally {
  chrome.kill()
}
