# Email sender verification errors

Status: bilingual text prepared on branch `ses-verification-errors`; browser review of the rendered sections and publication are pending.

## Scope and originals

- `integrations/set-up-email-sending.md` (en/es), a narrow correction. Step 5 no longer describes 72 hours as a propagation allowance. It now says the sending service checks for 72 hours after the sender is added or its domain changes, and that verification then stops. The troubleshooting section **You added the records but cannot use Email yet** / **Agregaste los registros pero todavía no puedes usar correo electrónico** keeps its checklist and gains one subsection per verification result.
- Originals as on `main` are in `originals/email-verification-errors-20261204/`. SHA-256: EN `693d15127fb48eab9c3854fe9fe4825990f9795d0f120a16d070424aff405d0a`, ES `4ea12389c89009a3304366af43dfcb493502cd7b2a7978a565ec2798ade2efbb`.
- Titles, routes, links, the rest of the guide and its publication state are unchanged.

## Evidence

- The Rails sweeper (`SES::VerificationSweeper`, every five minutes) reads the sending identity's status. It activates the sender when sending and DKIM are verified, and marks it `failed` when the identity reports `FAILED`. A failed sender is never checked again.
- The identity's verification result carries one of these error types. Each maps to a subsection with a fixed anchor that is the same in both locales, so Hellotext can link to it:

| Error type | Anchor |
| --- | --- |
| `HOST_NOT_FOUND` | `#dkim-records-not-found` |
| `TYPE_NOT_FOUND` | `#dkim-wrong-record-type` |
| `INVALID_VALUE` | `#dkim-wrong-value` |
| `DNS_SERVER_ERROR`, `SERVICE_ERROR` | `#dns-temporary-error` |
| Status `FAILED` (72-hour window expired) | `#verification-expired` |

  Replication error types are internal to Hellotext's setup and are not documented for customers.
- On 2026-11-30 a production sender's identity was last checked about 72 hours after it was created (`HOST_NOT_FOUND`) and then reported `FAILED`. A campaign created two days later used that sender and sent nothing. This is the case that prompted the correction.
- Re-saving a failed sender calls the register step, which moves it back to pending. The identity is still failed, though, so the sweeper marks the sender failed again. The guide therefore sends customers to support to restart verification. Support restarts the identity's DKIM check, which keeps the same tokens, and then re-saves the sender.

## Figure decision

No screenshots. The verification result is not shown in the Hellotext interface yet. When the integrations list shows the unverified sender state, consider a capture of that row next to these subsections.

## Pending

- Rendered review of both locales at desktop and mobile widths, including the new anchors.
- Rails follow-ups that will link to these anchors: the integrations-list status tooltip and the owner email sent when a sender fails.
