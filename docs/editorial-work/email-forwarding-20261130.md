# Email forwarding setup

Status: bilingual text and two screenshots per locale prepared on branch `email-forwarding-guide`; desktop and mobile review of the rendered figures and publication are pending.

## Scope

- `integrations/set-up-email-sending.md` (en/es): new step 4, **Receive emails in Hellotext** / **Recibe correos en Hellotext**, covering the forwarding address, Gmail and Microsoft 365 forwarding, checks, what reaches the Inbox, reply routing and changing the address. The finish step becomes step 5.
- `numbers/email-channel-fundamentals.md` (en/es): the reply address, reply matching, new-email and missing-reply sections now describe the forwarded case and link to that step.

Originals of all five touched files, as on `main`, are in `captures/email-forwarding-20261130/originals/articles/`.

## Visual plan

| Section | Reader question | Decision |
| --- | --- | --- |
| Copy your forwarding address | Where is the address and what does the page look like before mail arrives? | Screenshot: title, address card with **Change address**, waiting notice. |
| Forward from Gmail | Where does Gmail's confirmation link appear? | Screenshot: address card and Gmail confirmation card with **Confirm in Gmail**, after the Gmail steps. Recaptured on 2026-11-30: Gmail now sends only a link, so the card no longer shows a code. |
| Forward from Microsoft 365 | — | Prose: the steps happen in Microsoft's admin and Outlook, not in Hellotext. |
| Check that forwarding works | — | Prose: the receiving state is a one-line notice already quoted in the text. |
| What arrives / Where replies go / Change the address | — | Prose: conceptual, or a single link already shown in the first screenshot. |
| Email channel fundamentals changes | — | Prose: short notes linking to the setup step. |

No recipient example: the step configures receiving, it does not send a customer message.

## Capture

`captures/email-forwarding-20261130/capture-records.json` records the route, demonstration data, viewport, density, crops, hashes and color verification. `capture.mjs`, `fixture.rb` and `login.sh` reproduce the captures against a local application (the seed password is not stored). Untagged originals are in `originals/captures/`; the published files in `images/editorial/email-forwarding-20261130/` differ only by the attached Display P3 profile.

## Checks

- `yarn build` passes, including the security header check.
- Pending: both figures in both locales at desktop and mobile widths, and the served assets on the deploy preview.
