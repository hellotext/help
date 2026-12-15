# Connect Shopify: sales channels page

## Source and state before editing

- Article key: `integrations/connect-shopify.md`. Published routes follow the article's existing English and Spanish slugs, which are unchanged.
- Pre-edit bodies are preserved byte for byte under `originals/connect-shopify-sales-channels/`. SHA-256: Spanish `9c86fbb80177a5d7e7c5ac48eec7dec1898ee5723c6f3c9cb383f48d2de31916`; English `6eb2f1407fe4d7eb1c64b8bcc4dbd0ea542d1b01308fbda7a6ef49987fe61590`.
- Started from Help `origin/main` at `f947cfc9` on `shopify-sales-channels`. Titles, slugs, languages, navigation and existing sections are preserved.

## Reader task and article-specific plan

After authorizing the Hellotext app, a merchant now lands on **Canales de venta** before the customer import: a switch per Shopify sales channel, a responsibility notice and a required confirmation. Later they can reopen it from the Shopify integration's menu. Stores connected earlier must update permissions before all channels appear. The reader needs to know what turning a channel on or off does, why Online Store is locked, why an app they don't recognize as a channel may show up, what they accept, and how to change channels later.

1. In **Conecta tu tienda Shopify / Connect your Shopify store**, one paragraph after the redirect pointing to the new section, before the import question, matching the flow (authorize, channels, import).
2. A new **Canales de venta / Sales channels** section with a `sales-channels` anchor after the connection steps: the effect of on and off in product terms (campaigns and playbooks/misiones, no subscription wording); that switching a channel off wins over Shopify marketing consent for new customers; Online Store with the *Sitio web / Website* tag always on; apps that create orders through the API appearing as channels; the status line; the confirmation and what Hellotext records.
3. A **Cambia tus canales después / Change your channels later** subsection: the integration's three-dot menu, *Guardar / Save*, and the *Actualizar permisos / Update permissions* notice for stores connected before the step.
4. Visuals: a screenshot of the page would show the switches, the locked Online Store and the confirmation. The page ships in hellotext/hellotext#7825 and isn't deployed, so it can't be captured from the current interface; the capture is pending. The text names every control and label.
5. No recipient example: the page decides who can be contacted and sends nothing itself.
6. Spanish written first and English adapted. UI labels use the guide's existing italics. The Rails PR should merge and deploy before this Help PR.

## Checkpoint

Both translations gained one paragraph in the connection steps, one section with the `sales-channels` anchor and one subsection; no existing text changed.

The production-mode Jekyll build passed with Ruby 3.3.12. `_site/connect-shopify.html` and `_site/es/conecta-shopify.html` contain the new heading, the `sales-channels` anchor and the in-page link from the connection steps, with no unrendered Liquid; `docs/` is absent from `_site`. Browser review at desktop and mobile widths is pending on the Netlify deploy preview.
