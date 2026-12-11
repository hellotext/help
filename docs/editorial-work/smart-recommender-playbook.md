# Smart Recommender playbook

## Commit closure — 2026-10-11

The real local verifying commit is `5c25235e38e1defe08c17359a5de5d3a7e5872bf`. The inventory now marks this bilingual pair `local_verified` and points here; all other 153 rows are preserved. There are 39 unresolved pairs. The [committed verification closure](captures/smart-recommender-revalidation-20261011/local-verification-committed.json) binds the immutable review receipts below. Publication remains separately verified after the authorized PR and deployment. The following revalidation section records the state before this commit closure.

## Current local revalidation — 2026-10-11

The ES and EN guides pass the current source review, normal production build, local HTTP byte checks and complete rendered-page review. The inventory remains `in_progress` until a real verifying commit is created. This continuation does not claim publication.

The isolated branch starts at Help `438e30b531e539fca07ad5c62686b0e97201d6d4`. Two narrow corrections were made in each language: add the canonical Discounts link with existing-store-offer scope, and clarify that Custom Agent intents support informational tasks without adding product recommendation tools. Nine headings, 24 existing links, seven static figure blocks per language and the shared stub are preserved. Each language now has 25 Liquid links.

The 28 previously published native 2× Display P3 PNGs retain their original bytes, public paths and provenance. They show independent fictional, unsaved states. No application capture, upload, runtime, database, provider, recommendation, message or delivery action was performed in this continuation.

## Source and coverage

The scoped source review is bound to app revision `afacda5636225888e44666da2e6d76fdd6a1425f` through immutable source reads and renderer comparisons. It approves reuse of the controls while retaining historical capture limitations; it does not assert that these images were captured from that revision or verify a production deployment. The Discount component uses existing store offers. Its detailed configuration and Follow-up controls remain in the canonical customization guide.

Seven complementary figures cover product identity, knowledge upload, incoming channels, tone, escalation, web search and prompt editing. Purpose, audience, troubleshooting, testing and reporting are covered by scoped prose and canonical links. The [section coverage plan](captures/smart-recommender-revalidation-20261011/plan.md) explains each omission; configuration screenshots are not executed tests or outcome evidence.

## Local verification

Ruby 3.3.6 with existing dependencies completed `yarn build` and security-header checks. All 28 source images match both built copies (56 comparisons), and generated JavaScript bytes remain intact. Local GET checks matched both complete HTML pages, 56 PNG copies, eight JavaScript resources and two stylesheets to the build; seven internal/documentation paths returned 404. Production HTTP headers and deployment are separate from this loopback verification.

Both complete pages were reviewed at 1440, 580 and 390 CSS pixels. The durable evidence contains 20 consecutive native page segments with 100 CSS pixels of overlap and 42 native figure details: 62 unmodified 2× Display P3 PNGs. Root reviewed Spanish composition, the article owner reviewed all Spanish details, and an independent reviewer inspected all English composition/details and final prose. No visual findings remain: essential controls are legible, figures are static, stages and insets fit the guide column, native size caps are respected, and no scrollbar or horizontal clipping is visible. Only the dedicated Help review processes were used and then stopped.

The [final review](captures/smart-recommender-revalidation-20261011/final-review.json), [local verification](captures/smart-recommender-revalidation-20261011/local-verification.json) and [evidence index](captures/smart-recommender-revalidation-20261011/evidence-index.json) bind the exact sources, build, image hashes and independent receipts. The inventory is unchanged; commit and public verification belong to the subsequent authorized publication step.

## Preserved history

The [previous work record](captures/smart-recommender-revalidation-20261011/originals/docs/editorial-work/smart-recommender-playbook.md) is preserved byte exact. It records the original source audit, capture provenance, local verification and publication through PR #375 / merge `1930354d5bb66213c26399dcb91be4598ed3c0be`, with verifier `d84f01ba7cc51c090ae5c2794157a00adfe4874e`. Its [public verification receipt](captures/smart-recommender-playbook/public-verification.json) remains historical evidence. The current copy and render checks are recorded separately above.

## What you'll promote section (2026-12-11)

Added `## What you'll promote` / `## Qué vas a promocionar` between the configuration overview and the prompt section in both locales, for the Assortment component that hellotext/hellotext#5726 adds to Smart Recommender and the engine change that makes recommendations follow its rules. The app's «Learn more» / «Leer más» link on the component subtitle points to these anchors (`#what-youll-promote`, `#qué-vas-a-promocionar`), so keep the headings stable. Also added one configuration bullet linking to the section, and extended the "no good match" line in the troubleshooting list to cover matches outside the rules.

| Reader question | Visual |
| --- | --- |
| How do I write the rules, and what do alternatives do? | `rules-{es,en}`: two alternatives on the fictitious «Óptica Lumen» catalog — Lumen, or Sol up to 100 — with the «Learn more» link visible. |
| How do I pick products, or match a word? | `chooser-{es,en}`: the product picker after typing «montura», with two products, «Contiene» / Contains, and the exclude buttons. |
| What does Estimated target show? | Prose only: the rules figure already carries the reader's attention; the estimate lists product cards without images in the demo catalog. |
| What happens when a customer asks for a sold-out product, or the rules can't be checked? | Prose only: runtime behavior, not an editor state. |

Six new native Display P3 2× PNGs (desktop rules 628 px logical, mobile rules 422 px logical, chooser 383 px logical with no separate mobile source because it already fits), published byte-identical under `images/journeys/smart-recommender-playbook/`; originals in `captures/smart-recommender-playbook/native/`, provenance in `captures/smart-recommender-playbook/what-youll-promote-capture.json`. Figure frames cap at 646 px and 401 px (logical width + 18 px inset). The rules were written to the local demo playbook by a runner script and the playbook was never enabled; the demo user's locale was switched to Spanish for the Spanish captures and restored to English.

Known limitations: in the Spanish desktop figure the second alternative's search box truncates its placeholder to «Bus…».

Local verification: production Jekyll build; both anchors exist and both in-article links resolve in each locale; figures static (no link); 1440 px shows the rules at native 628 px and the chooser at native 383 px in a 774 px stage, 390 px shows the mobile rules source and the chooser at 316 px in a 358 px stage; built image bytes match the originals. Public verification pending: merge after the engine PR for hellotext/hellotext#5726 deploys.

### Stock removed (2026-12-11)

Stock stopped being an Assortment rule (hellotext/hellotext#5726): the Smart Recommender offers products in stock only, new Assortments start with no rules, and the editor has no Stock field or «Price & stock» group. Both locales now say the agent only recommends products in stock, drop the Stock rule, the «Price & stock» group name and the sold-out offering paragraph, and keep the in-stock variant substitution sentence. The four rules figures (desktop and mobile, en and es) were retaken on the same demo playbook and route with two alternatives without Stock (Lumen, or Sol up to 100; 5 products), after the app's new form description; the chooser figures show no stock and were kept. Crops, sizes and hashes are in the capture JSON (`recaptures`). The demo user's locale was switched to Spanish and back, and the demo rules were reset to empty afterwards.

Local verification: production Jekyll build; built image bytes match; 1440 px shows each rules figure at native 628 px in a 774 px stage, 390 px shows the mobile sources at 316 px in a 358 px stage; figures static. Public verification pending: merge after the app change deploys.
