# Order Cancellation Assistant

## Scope and sources

The [Help snapshot before this edit](https://github.com/hellotext/help/tree/4afef6036cceb34782d20667ed0586a5d252ef6e) preserves both translations of the cancellation guide, its shared description, the playbook library and the order notice guide. The [earlier article copies](captures/playbooks-overview/deferred-order-cancellation/originals/) predate the addition of the Follow-up link in each language.

The Spanish and English pages keep their routes and the two component anchors linked from the application. The library entry summarizes the available actions. The order notice exception covers requests that are still pending.

- [Cancellation instructions](https://github.com/hellotext/hellotext/blob/667c690892/app/prompts/order.cancellation.txt) and [playbook implementation](https://github.com/hellotext/hellotext/tree/667c690892/app/models/playbook/order_cancellation) cover customer choice, eligibility, actions and separate payment outcomes.
- [Playbook setup](https://github.com/hellotext/hellotext/blob/667c690892/db/seeds/playbooks.rb), [recovery](https://github.com/hellotext/hellotext/tree/667c690892/app/models/cg/runtime/order_cancellation_recovery) and [order notices](https://github.com/hellotext/hellotext/blob/667c690892/app/models/playbook/order_update/schedule_attempt.rb) define the other boundaries.
- The shipping section follows the in-progress VTEX implementation in `app/models/playbook/order_cancellation/gateway/vtex/shipping_refund.rb` and the matching agent instructions. The article labels this option as in development. Recheck the availability note and payment restrictions when it ships.

## Editorial choices

The guide explains what happens to an order and its payment. A worked total shows why waiving a charge differs from returning money. A chat preview would show only one outcome and could imply a guaranteed offer or refund. The cutoff table includes every choice, and the offer descriptions explain eligibility that a static switch cannot show. The setup, handoff and testing sections use the control names. No new screenshots or message examples are needed for this wording change. Existing figures in the related guides are unchanged.

## Local review

Reviewed the English and Spanish guides at `f335415b`. The production build and security header checks passed with Ruby 3.3.6 and Node 22. In Chrome at 390 and 1440 CSS pixels, all six pages fit their viewports. Both cancellation guides retained their policy and save strategy anchors, working article links, a complete reading index and the two comparison tables. The exported editorial scripts matched the source and the build excluded the work records.

The related changes are limited to the library entry and the cancellation notice exception. Their broader editorial history remains in [Playbook library](playbook-library-by-mission.md) and [Follow-up](playbook-followup.md). No live store transaction or deployment was part of this review.
