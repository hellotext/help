// Captures the Hellotext side of connecting WhatsApp for the Connect WhatsApp Help guide.
//   node capture.mjs <cookie-jar> <out-dir> <locale> <rails-root> [only-figure ...]
// Walks the real wizard in the local capture app (http://localhost:3180, Meta stubbed by
// meta_stub.rb), calling fixture.rb between steps. Isolated headless Chrome (own profile, DevTools
// on 127.0.0.1 only), Display P3, device scale factor 2. Each page is checked before and after its
// capture; a mismatch discards the file. Form steps that would queue a Meta import (templates and
// phone numbers) are opened by URL and never submitted.
import { spawn, spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const [jarPath, outDir, locale, railsRoot, ...only] = process.argv.slice(2)
const base = 'http://localhost:3180'
const business = '/demo-pro'
const port = 9551
// The wizard's footer is fixed to the bottom of the window, so each step gets a window tall enough
// to show its whole form above it.
const viewport = { width: 1200, height: 800, deviceScaleFactor: 2, mobile: false }
async function setHeight(ws, height) {
  viewport.height = height
  await send(ws, 'Emulation.setDeviceMetricsOverride', viewport)
}
const fixture = join(dirname(fileURLToPath(import.meta.url)), 'fixture.rb')

function runFixture(...args) {
  const result = spawnSync('bin/rails', ['runner', fixture, ...args], { cwd: railsRoot, encoding: 'utf8', env: { ...process.env, AIKIDO_DISABLE: 'true' } })
  if (result.status !== 0) throw new Error(`fixture ${args.join(' ')} failed: ${result.stderr.split('\n')[0]}`)
  return result.stdout.trim().split('\n').at(-1)
}

const profile = mkdtempSync(join(tmpdir(), 'ht-help-capture-'))
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${port}`, '--remote-debugging-address=127.0.0.1',
  `--user-data-dir=${profile}`, '--force-color-profile=display-p3-d65', '--hide-scrollbars',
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
async function waitFor(ws, expression, what) {
  for (let i = 0; i < 60; i++) {
    if (await evaluate(ws, `!!(${expression})`)) return
    await sleep(250)
  }
  throw new Error(`timed out waiting for ${what}`)
}
async function go(ws, path) {
  await send(ws, 'Page.navigate', { url: base + path })
  await sleep(1500)
  await waitFor(ws, 'document.readyState === "complete"', `load of ${path}`)
}

// Netscape cookie jar from curl: domain, flag, path, secure, expiry, name, value.
function cookies() {
  return readFileSync(jarPath, 'utf8').split('\n')
    .map((line) => line.replace(/^#HttpOnly_/, ''))
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => line.split('\t'))
    .filter((fields) => fields.length >= 7)
    .map(([domain, , path, secure, , name, value]) => ({ name, value, domain, path, secure: secure === 'TRUE', url: base }))
}

const stateCheck = (ready) => `(async () => {
  await document.fonts.ready
  await Promise.all([...document.images].map((img) => img.complete ? null : new Promise((r) => { img.onload = img.onerror = r })))
  return {
    path: location.pathname, lang: document.documentElement.lang, title: document.title,
    width: innerWidth, height: innerHeight, dpr: devicePixelRatio, visualScale: visualViewport.scale,
    scrollY, ready: !!(${ready}),
  }
})()`

// crop, when given, is an expression for the window band to keep, as { top, height } in CSS px.
async function shoot(ws, name, { path, ready, crop }) {
  if (only.length && !only.includes(name)) return
  await waitFor(ws, ready, `${name} to be ready`)
  await sleep(600)
  const before = await evaluate(ws, stateCheck(ready))
  if (!path.test(before.path) || before.lang !== locale || !before.ready || before.width !== viewport.width ||
      before.height !== viewport.height || before.dpr !== viewport.deviceScaleFactor || before.visualScale !== 1) {
    throw new Error(`${name}: unexpected page state before capture: ${JSON.stringify(before)}`)
  }
  // The whole window, or the crop's band of it, full width. Clip coordinates are the document's, so
  // a scrolled page starts at scrollY.
  const band = crop ? await evaluate(ws, crop) : { top: 0, height: viewport.height }
  if (band.top < 0 || band.top + band.height > viewport.height) throw new Error(`${name}: crop outside the window: ${JSON.stringify(band)}`)
  const clip = { x: 0, y: before.scrollY + band.top, width: viewport.width, height: band.height, scale: 1 }
  const { data } = await send(ws, 'Page.captureScreenshot', { format: 'png', clip })
  const after = await evaluate(ws, stateCheck(ready))
  if (JSON.stringify(after) !== JSON.stringify(before)) throw new Error(`${name}: page changed during capture: ${JSON.stringify(after)}`)

  const file = join(outDir, `${name}-${locale}.png`)
  writeFileSync(file, Buffer.from(data, 'base64'))
  console.log(JSON.stringify({ name, file, state: before, viewport, css_clip: clip }))
}

const click = (selector) => `(() => { const el = document.querySelector(${JSON.stringify(selector)}); el.click(); return true })()`

try {
  console.log(runFixture('reset'))
  console.log(runFixture('locale', locale))

  const target = await pageTarget()
  const ws = await connect(target.webSocketDebuggerUrl)
  await send(ws, 'Network.enable')
  await send(ws, 'Network.setCookies', { cookies: cookies() })
  await send(ws, 'Emulation.setDeviceMetricsOverride', viewport)
  await send(ws, 'Page.enable')

  // The development profiler badge would sit over the logo: pp=disable turns it off for this session.
  await go(ws, `${business}/settings/integrations?pp=disable`)

  // Settings > Integrations, before WhatsApp is connected.
  await setHeight(ws, 720)
  await go(ws, `${business}/settings/integrations`)
  await shoot(ws, 'integrations', { path: /\/settings\/integrations$/, ready: 'document.querySelector(`a[href$="/settings/integrations/new"]`)' })

  // Browse integrations: the catalog's Communication group, where WhatsApp is. The header is fixed
  // and translucent, so whatever scrolls under it shows through: the group is scrolled below it and
  // cropped with 32 CSS px around it, leaving the header and the neighbouring groups out.
  await setHeight(ws, 800)
  await go(ws, `${business}/settings/integrations/new`)
  const communication = 'document.querySelector(`a[href$="/settings/integrations/whatsapp/new"]`).closest("section.card-group")'
  await evaluate(ws, `(() => { scrollTo(0, scrollY + ${communication}.getBoundingClientRect().top - 150); return true })()`)
  await shoot(ws, 'choose-integration', {
    path: /\/settings\/integrations\/new$/,
    ready: 'document.querySelector(`a[href$="/settings/integrations/whatsapp/new"]`)',
    crop: `(() => { const rect = ${communication}.getBoundingClientRect(); return { top: Math.round(rect.top) - 32, height: Math.round(rect.height) + 64 } })()`,
  })

  // Getting started: both requirements checked, Next enabled.
  // Spanish wraps to more lines on this step and on the templates step, so those windows are taller.
  await setHeight(ws, locale === 'es' ? 1180 : 1120)
  await go(ws, `${business}/settings/integrations/whatsapp/new`)
  await evaluate(ws, `(() => { document.querySelectorAll('[data-whatsapp--profile-target="requirementCheckbox"]').forEach((box) => { if (!box.checked) box.click() }); return true })()`)
  await shoot(ws, 'getting-started', {
    path: /\/settings\/integrations\/whatsapp\/new$/,
    ready: `[...document.querySelectorAll('[data-whatsapp--profile-target="requirementCheckbox"]')].every((box) => box.checked) && !document.querySelector('[data-whatsapp--profile-target="continueButton"]').disabled`,
  })

  // Next creates the draft profile and opens the catalog choice.
  await setHeight(ws, 640)
  await evaluate(ws, click('[data-whatsapp--profile-target="continueButton"]'))
  await sleep(2500)
  await shoot(ws, 'catalog-choice', { path: /\/settings\/integrations\/whatsapp\/[^/]+\/mode$/, ready: 'document.querySelector(`input[type="radio"][value="no"]:checked`)' })

  // Next without a catalog opens the connect step.
  await setHeight(ws, 800)
  await evaluate(ws, click('[data-whatsapp--profile-target="submitButton"]'))
  await sleep(2500)
  await shoot(ws, 'create-profile', { path: /\/settings\/integrations\/whatsapp\/[^/]+\/connect$/, ready: 'document.querySelector("#facebook-login-button") && !document.querySelector("#embed-result:not(.hidden)")' })

  // Meta's signup popup cannot run here. Its result is what it leaves in the form: a code and the
  // WhatsApp Business Account ID. The fixture creates the profile that signup would connect, and
  // the stubbed integration returns it, so the real success response renders.
  console.log(runFixture('connected'))
  await evaluate(ws, `(() => {
    document.querySelector('input[name="code"]').value = 'help-capture-demo-code'
    document.querySelector('input[name="waba_id"]').value = '100000000000001'
    const submit = document.querySelector('#submit')
    submit.disabled = false
    submit.click()
    return true
  })()`)
  await shoot(ws, 'profile-created', { path: /\/settings\/integrations\/whatsapp\/[^/]+\/connect$/, ready: 'document.querySelector("x-embed-success")' })

  const profileId = runFixture('profile-id')
  await setHeight(ws, locale === 'es' ? 1620 : 1560)
  await go(ws, `${business}/settings/integrations/whatsapp/${profileId}/templates`)
  await shoot(ws, 'import-templates', { path: /\/templates$/, ready: 'document.querySelectorAll(`input[name="whatsapp_profile[metadata][templates_to_import][]"]`).length === 4' })

  await setHeight(ws, 1050)
  await go(ws, `${business}/settings/integrations/whatsapp/${profileId}/phones`)
  await shoot(ws, 'import-phones', { path: /\/phones$/, ready: 'document.querySelectorAll(`input[name="whatsapp_profile[metadata][phone_numbers_to_import][]"]`).length === 3' })

  // The last step shows "Importing…" until the import job finishes; the fixture finishes it the
  // way that job would, so the page shows its final state.
  console.log(runFixture('ready'))
  await setHeight(ws, 640)
  await go(ws, `${business}/settings/integrations/whatsapp/${profileId}`)
  await shoot(ws, 'done', { path: new RegExp(`/settings/integrations/whatsapp/${profileId}$`), ready: 'document.querySelector("a[href$=\\"/settings/integrations\\"], button")' })

  await setHeight(ws, 720)
  await go(ws, `${business}/settings/integrations`)
  await shoot(ws, 'ready', { path: /\/settings\/integrations$/, ready: 'document.body.innerText.includes("555")' })

  ws.close()
} finally {
  chrome.kill()
}
