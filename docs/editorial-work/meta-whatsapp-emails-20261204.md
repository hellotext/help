# Turn off Meta's WhatsApp emails, and the current WhatsApp wizard

Status: bilingual text and wizard screenshots prepared on branch `meta-whatsapp-emails-guide`; browser review, the Meta menu check and publication are pending. Publish only after the Hellotext WhatsApp alert emails (hellotext/hellotext#7457) are deployed, because the new section tells customers those emails replace Meta's.

## Scope and originals

- `integrations/connect-whatsapp.md` (en/es): one new subsection at the end of **Next Steps** / **Próximos pasos**, after the green badge and before troubleshooting. Its fixed anchor `#turn-off-meta-emails` is the same in both locales, so the last screen of the Hellotext WhatsApp wizard can link to it with `help_guide_url(permalink: 'integrations.whatsapp', section: 'turn-off-meta-emails')`.
- Same article, **Getting started** / **Empezando**: the Hellotext wizard walkthrough now follows the current wizard, with new screenshots (below). Changes:
  - The catalog choice step is new: *Choose whether to create a catalog* / *Elige si quieres crear un catálogo*, and what choosing yes adds (*Choose your catalog* after connecting).
  - Button names now match the app: *Next* / *Siguiente* instead of *Continue*, *Skip & Continue* and *Save & Continue*. One sentence explains *Save & Close* / *Guardar y Cerrar*.
  - Templates: with none to import, click *Next* without selecting any (there is no skip button any more).
  - Phone numbers: *Import all phone numbers* is selected by default.
  - Finish: the *Importing...* state, and the verification steps the last screen shows for unverified businesses.
  - The connected number in Integrations shows its status, quality and limit.
  - Spanish: *Opciones* → *Ajustes*, the menu's current name.
- The Meta signup popup steps (`facebook1-8.jpeg`) are Meta's screens and are unchanged.
- The 18 old wizard JPEGs (`images/integrations/whatsapp/{en,es}/{integrations,choose-integration,getting-started,create-profile,profile-created,import-templates,import-phones,done,ready}.jpeg`) are removed; only this article used them (and the snapshots under `originals/`, which are not built).
- Originals as on `main` are in `originals/meta-whatsapp-emails-20261204/`. SHA-256: EN `88fbc4e5b5e752cb5753a583ed7b1256c3b1d54ee0b96796ebc96a4d678076b9`, ES `3226cd98446348a02c467b83b356ee84df29f53fb9a2c37c7b5756c72ce23e96`.
- Titles, routes, the rest of the guide and its publication state are unchanged.

## Evidence

- Meta's steps come from its help article "Change your notification settings in Meta Business Suite" (https://www.facebook.com/business/help/486960815135452), read on 2026-12-04 in English and Spanish: **Settings** / **Configuración** → **Notifications** / **Notificaciones** → below **Business updates** / **Actualizaciones del negocio**, a Meta Business Suite toggle and an email toggle for each type of notification. The settings link is `https://business.facebook.com/settings`. The article does not list the notification types.
- The emails and their recipients, from the Rails branch `whatsapp-alert-emails`:

| Event | Recipients |
| --- | --- |
| A send fails with Meta's payment error (131042) | Owner and Administrators |
| A template is rejected, paused or disabled | Owner, Administrators and Managers |
| The template of a scheduled or sending campaign is paused or disabled | The campaign's creator, or the Owner if the creator is gone |
| The WhatsApp account is disabled, scheduled to be disabled, or restricted | Owner and Administrators |

  The business's CX contact gets a copy of each one. The section leaves that out, because it is an internal arrangement.
- The Rails branch no longer emails when a phone number's quality rating drops: production received no `phone_number_quality_update` webhooks in the 30 days before 2026-12-04, so that email was dropped. The table above is the branch's complete list.
- So step 4 turns off Meta's emails only for payments, template status and account status, the events in the table, and the section tells readers to keep every other WhatsApp email on, quality rating included, because Meta's email is their only warning for those (review comment on PR #431). Hellotext's emails cover the template statuses that need action; Meta's template approvals need none.
- The wizard text comes from Hellotext master `3717f50d32`: `WhatsApp::ProfilesController` (catalog choice, connect), `WhatsApp::TemplatesController` (*Next* with nothing selected goes to phone numbers; *Save & Close* returns to Integrations), `WhatsApp::PhoneNumbersController`, the wizard views and their en/es locale files.

## Figures

- Wizard screenshots: 10 per locale in `images/editorial/connect-whatsapp-20261204/`, captured on 2026-12-04 from the local application at master `3717f50d32` with fictional data (Café Norte, fictional Meta IDs, +1 555-010-01xx numbers, fictional templates). Meta's API was stubbed and no message was sent. The scripts, the stub and the full capture record (crop, viewport, density, color profile and SHA-256 of each file) are in `captures/connect-whatsapp-20261204/`. Chrome embedded the Display P3 profile itself, so the published files are Chrome's bytes and also the originals.
- Turn off Meta's emails: still no screenshot. The useful capture is Meta Business Suite's **Notifications** page with the WhatsApp email toggles, and capturing it needs a signed-in business portfolio. Step 3 says "find the WhatsApp notifications" without naming them for the same reason.

## Pending

- In a real Meta Business Suite (EN and ES), confirm that WhatsApp notification types appear below **Business updates**, note their exact labels, and capture the toggles with demonstration data. Then replace the topics in step 4 (payments, template status, account status, quality rating) with Meta's labels and add the screenshot after step 4.
- Rendered review of both locales at desktop and mobile widths: the 10 wizard figures and the `#turn-off-meta-emails` anchor. The production build passes and renders 10 figures per locale with no old wizard images.
- Rails follow-up: the "How to turn them off" link in the wizard's last screen points to this anchor.
