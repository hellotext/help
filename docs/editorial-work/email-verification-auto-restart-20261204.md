# Email sender verification: automatic restart

Status: bilingual text prepared on branch `ses-verification-auto-restart`; browser review of the rendered sections and publication are pending. It describes behaviour from Rails PR hellotext/hellotext#7495, so publish it once that PR is deployed.

## Scope and originals

- `integrations/set-up-email-sending.md` (en/es), a narrow correction to text added in `email-verification-errors-20261204.md`:
  - Step 5 no longer says a stopped verification "does not resume on its own".
  - The introduction to the verification results now points to the sender's label and its **Troubleshoot** / **Solucionar problemas** link, instead of a result relayed by support.
  - **More than 72 hours have passed since you added the sender** (`#verification-expired`) replaces "contact support" with the daily recheck, the 14-day limit and the **Retry verification** / **Reintentar verificación** menu item.
- Originals as on `main` (`ecac5ad2`) are in `originals/email-verification-auto-restart-20261204/`. SHA-256: EN `c52e6026ecf532072328971cf92ca57ad84050538947e4781aa13982d21d8603`, ES `8403c7596a37059d08654aa738ef0d8f1a0ba41d6916a113b20118fd7f7f7df1`.
- Titles, routes, anchors, links and the rest of the guide are unchanged.

## Evidence

- On 2026-12-04, deleting a domain identity and creating it again in the sending service returned the same three DKIM tokens, so restarting verification keeps the records the customer published. The test used a throwaway subdomain identity, which was deleted afterwards.
- Rails PR hellotext/hellotext#7495: once a sender fails, `SES::VerificationSweeper` looks up its three DKIM CNAMEs once a day for 14 days and restarts verification as soon as they match. After 14 days, or if the sending service fails a sender it restarted, it stops and emails the business owner, with CX in copy. A failed sender's three-dot menu has **Retry verification**, available to owners and administrators. The sender's label reads **Verification stopped** / **Verificación detenida** while it is failed.
- The owner gets an email when the sender is verified, when verification stops after 72 hours, and when Hellotext stops checking.

## Figure decision

No screenshots in this batch. A capture of a failed sender's row with its label and the **Retry verification** menu item would help the `#verification-expired` steps. Capture it once the Rails PR is deployed.

## Pending

- Rendered review of both locales at desktop and mobile widths.
- Publication after hellotext/hellotext#7495 is deployed.
- The screenshot described above.
