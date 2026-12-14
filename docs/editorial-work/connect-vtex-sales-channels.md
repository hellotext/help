# Connect VTEX: sales channels step

## Source and state before editing

- Article key: `integrations/connect-vtex.md`. Published routes: `https://help.hellotext.com/connect-vtex` and `https://help.hellotext.com/es/conecta-vtex`.
- Pre-edit bodies are preserved byte for byte under `originals/connect-vtex-sales-channels/`. SHA-256: Spanish `b3c60b6652cf140d4a6899120f8dfab91adaf9cab4f56ce2098cdb52ff3ff511`; English `e140dcf40142210b2e7c73e911f091e7da18dd85993d1f7720113b611d840260`.
- Started from Help `origin/main` at `ba3a28a2` on `vtex-sales-channels`. Titles, slugs, languages, navigation, existing anchors (`checkout`, `legacy-cms`, `affiliate`) and publication state are preserved.

## Reader task and article-specific plan

A merchant going through the VTEX setup wizard reaches a new step after the domain: a switch per VTEX sales channel (trade policy), a responsibility notice and a required confirmation. They need to know what turning a channel on or off does, why the website channel is locked, what the line under each channel means, and what they accept with the checkbox.

1. Add **Canales de venta / Sales Channels** after **Configuración de Dominio / Domain Setup**, matching the wizard's order (domains, channels, checkout, install, affiliate), with a `sales-channels` anchor for the wizard's guide link.
2. Describe the effect in product terms: an enabled channel's customers can receive campaigns and playbooks (misiones); a disabled channel's orders are still imported but its new customers aren't contacted. No subscription wording.
3. Explain the locked **Sitio web / Website** channel, when to disable marketplace channels, the status lines (**Activado por defecto**, **Desactivado por el equipo de Hellotext**), that later VTEX channels start enabled, the confirmation and what Hellotext records, and that changes after setup go through support.
4. Visuals: a screenshot of the step would show the switches, the locked website channel and the confirmation. The step ships in the Rails PR (`sales-channel-decisions`) and isn't deployed, so it can't be captured from the current interface; the capture is pending. The text names every control and label.
5. No recipient example: the step decides who can be contacted and sends nothing itself.
6. Spanish written first and English adapted. The Rails PR should merge before this Help PR.

## Checkpoint

Both translations gained one heading and the `sales-channels` anchor; no existing text changed.

The production-mode Jekyll build passed with Ruby 3.3.12 (3.3.6 is not installed locally). `_site/connect-vtex.html` and `_site/es/conecta-vtex.html` contain the new heading and the `sales-channels` anchor, with no unrendered Liquid; `docs/` is absent from `_site`. Browser review at desktop and mobile widths is pending on the Netlify deploy preview. The wizard's guide links point at `#sales-channels` in the Rails PR.
