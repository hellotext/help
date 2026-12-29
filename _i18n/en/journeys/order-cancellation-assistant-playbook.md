When a customer asks to cancel a purchase, **Order Cancellation Assistant** checks the order against your policy and the store's rules. On Shopify and VTEX, it can request cancellation of the whole order or just the items the customer selects. It can also offer one alternative that addresses the reason for cancelling.

**Cancellation and payment refunds have separate confirmations.** A store can confirm that it cancelled an order while the customer is still waiting for their money back.

## How the assistant handles a request

1. **Find the order.** The assistant checks the customer's orders. If several match, it asks which one they mean. If the order isn't listed, it can ask for the store's order reference and look it up directly.
2. **Check with the store.** The assistant uses the latest order, payment and item details to check each action separately. A store may allow full cancellation but block changes to individual items.
3. **Understand the reason.** If the customer has already explained what happened, the assistant uses that information. It can ask once and record the reason. The customer can proceed without giving one.
4. **Offer a relevant alternative.** If you enabled the save strategy and a suitable option is available, the assistant makes one offer. If the customer accepts, the assistant tries to make the agreed change without submitting a cancellation. If the customer declines, repeats the cancellation request or asks to skip offers, the assistant proceeds without asking again.
5. **Submit the request and report the result.** If the customer still wants to cancel, the assistant rechecks eligibility and submits only the cancellation they requested. If the order is already cancelled or a request is pending, it reports that status without submitting a second request.

## What you need to get started

- Connect [Shopify]({% link _integrations/connect-shopify.md %}) or [VTEX]({% link _integrations/connect-vtex.md %}) so the assistant can act on that store's orders. [Check that Hellotext receives orders]({% link _integrations/verify-data-and-signals.md %}) and associates them with the right customer.
- Open **Playbooks**, click **Explore Playbooks** and select **Order Cancellation Assistant**. Set up **Cancellation policy** and **Save strategy**.
- In **Escalation**, choose who handles requests that need a person. Review **Outgoing channels** and check that customers can reach you through the channels you use, such as the [Webchat Widget]({% link _captures/webchat-widget-playbook.md %}).
- In **Uploads**, add your cancellation rules, exceptions, refund timelines and return instructions. Use **Web search** to specify approved sources and **Agent prompt** to explain when to ask your team for help. These instructions can't give the assistant permission to change orders.
- Use **Properties to collect** to choose which customer details to request. An order reference alone doesn't establish that the order belongs to the customer.

### If an option is grayed out

Check the help text next to the option. Partial cancellation and retention offers require a supported store connection. To offer alternatives, turn on **Try to keep the order**.

- **Shopify.** If permissions are missing, go to **Settings → Integrations → Shopify** and select **Update permissions**. The assistant can only remove or replace editable, unfulfilled items. If the order currency differs from the store currency, your team needs to review the change.
- **VTEX.** For item or price changes, your store must have order modifications enabled through the Change v2 API. Once payment settles, partial cancellations, variant changes and order discounts require manual review. Shipping offers have separate requirements.

## Cancellation Policy component

Under **Allow cancellation until**, select the last stage at which you accept cancellation requests. The cutoff includes the selected stage and all earlier stages.

| Selected stage | Orders your policy includes |
| --- | --- |
| **Placed an order** | Placed orders only. |
| **Order confirmed** | Placed and confirmed orders. |
| **Order shipped** | Placed, confirmed and shipped orders. |
| **Order delivered** | All four stages. |

To stop accepting cancellations as soon as a package ships, choose **Order confirmed**. Selecting **Order shipped** includes that stage in your policy, but the store can still block cancellation. For example, the assistant can't cancel a whole Shopify order once the store has fulfilled any item.

- **Allow partial cancellation** lets the assistant remove specific items or quantities and keep the rest of the order. For example, if a customer bought two identical shirts, they can ask to cancel just one. If the store won't let the assistant remove that unit, it asks your team for help. It never cancels the entire order to fulfill a partial request.
- **Offer returns after shipping** lets the assistant explain how to return a purchase when your policy or the store blocks cancellation of a shipped or delivered order. Turn it off to send those cases to your team. This guidance doesn't open a return or issue a refund.

## Save Strategy component

Turn on **Try to keep the order** to allow one offer that addresses the customer's reason for cancelling. Turning it off skips all retention offers, including discounts, and preserves your other settings.

- **Offer item replacement** lets the assistant change a size or color to another available variant of the same product while the order is still editable. The customer must agree to the specific change. If a replacement requires an additional payment, the assistant can't complete the change.
- **Offer a shipping refund** lets the assistant cover the shipping cost on this order if the customer keeps it. The amount depends on what the store can verify.
- **Offer store credit** gives the customer credit toward a future purchase. Shopify credits the customer's account. VTEX issues the customer a gift card that expires after 12 months. The original payment stays in place.
- **Maximum store credit** sets a limit per order. Choose a currency and enter an amount greater than zero. With a 10 USD limit and 4 USD already issued or pending, at most 6 USD remains available.

### How the shipping offer works

The offer applies to the order the customer keeps. It doesn't change the shipping service or delivery date. The assistant can't promise faster delivery.

**Shopify** can refund the shipping amount the customer paid, less any shipping refund already issued. The assistant skips the offer if shipping was free or has already been refunded in full.

**Shipping offers for VTEX are in development.** If the switch asks you to connect Shopify, you can't enable this option for VTEX yet.

When available, the offer will depend on the payment status. For example, suppose the products cost 100 USD and shipping costs 10 USD.

| VTEX payment | After the customer accepts |
| --- | --- |
| Authorized or approved, before collection | **Shipping waiver.** VTEX lowers the final charge from 110 USD to 100 USD. |
| Already collected | **Shipping refund.** If the customer paid 110 USD, the assistant requests 10 USD back. The refund stays pending until VTEX confirms it. |

VTEX must allow both cancellation and editing. The assistant checks that the order has no previous changes and that the total will drop by exactly the shipping amount. VTEX may still list the shipping charge alongside an equal discount. The shipping option authorizes this adjustment once per order, independently of your **Discounts** settings.

After collection, the order must still be uninvoiced. Adyen must have processed the full amount in a single credit card payment. The transaction must still be active, allow partial refunds and have no previous refunds. Hellotext needs permission to read the payment in VTEX.

If the amount changes or the payment settles before the assistant applies the offer, it checks the order again. If an offer is still available, the customer must agree to the new terms.

### Discounts on the current order

In **Discounts**, select a strategy that allows AI incentives if you want the assistant to reduce the price of the current order. When you combine store offers with AI incentives, existing discounts count toward the limit. With AI incentives only, the assistant can't add a discount to an order that already has one.

A coupon for another purchase doesn't reduce this order's total. The assistant won't combine multiple offers to persuade the customer to keep the order.

## How to interpret the result

- **Pending request.** The store has received the request and hasn't confirmed the outcome yet. A VTEX seller can decline it. The assistant can check the status without submitting the request again.
- **Confirmed cancellation.** The assistant tells the customer what was cancelled. Shopify handles any applicable refund to the original payment method. VTEX manages the payment reversal or refund. The assistant only confirms a refund when it can verify the payment result.
- **Uncertain outcome.** If the store's response is lost, the assistant can check the operation's status. If the result is still unclear, it asks for a review. Check the order and payment in the store before trying again.
- **Rejected or failed request.** Check which steps succeeded. If an item was removed but the refund failed, your team should review the payment before attempting another change.

## When your team steps in

If the customer asks for a person, the assistant requests an [Inbox handoff]({% link _team/ai-handoff-to-inbox.md %}) immediately. It also asks for help if it can't verify the order or the customer needs an exception. When the store blocks cancellation of a shipped or delivered order, the assistant can explain how to return it if your policy allows it. Otherwise, it asks your team for help.

If an accepted offer fails, the assistant checks what the customer wants to do next before cancelling.

The assistant can't change the address, payment method or delivery instructions. It can't issue a refund for an arbitrary amount, approve a return or arrange a pickup.

Use [Order-Update Delight]({% link _journeys/order-update-playbook.md %}) for tracking questions and [Return & Exchange Helper]({% link _journeys/return-and-exchange-helper-playbook.md %}) to explain return and exchange requirements. Your team handles pickup arrangements.

## Reminders and follow-up after cancellation

The **[Follow-up]({% link _journeys/how-to-customize-a-playbook-safely.md %}#customize-follow-up)** card controls reminders, the wait and the final action when a customer stops replying. Silence doesn't count as accepting an offer.

After a confirmed cancellation, the assistant can ask whether the customer would like to hear about other products later. Recording that request requires a saved cancellation reason and the customer's explicit agreement. It doesn't change marketing consent. A message can go out no earlier than seven days after the request is recorded, subject to sending rules. A new purchase before then stops the message.

## How to test it

In **Playground**, enter the store reference for a test order that already exists in your store and Hellotext. Playground doesn't list orders without a reference. It can read real order data and available variants, but it simulates cancellations, changes, refunds, credits and later follow-up requests. A successful simulation can't guarantee that the store will accept the live operation.

Before [enabling the playbook]({% link _journeys/how-to-enable-a-playbook.md %}), try these cases.

- An order at the cutoff and another at the next stage. Check when the assistant explains returns or asks for help.
- A request to cancel a single unit. Check that the assistant respects the quantity even when the store blocks the change.
- A customer who declines the offer or prefers to skip the reason. Check that they can continue without repeated offers.
- An order with free shipping and another with paid shipping. Check that the assistant only offers to cover shipping when there's an eligible charge.
- A request to speak to a person. Check that the assistant requests a handoff without trying to save the order.

## What to review after launch

Compare Inbox conversations with the order and payment records in your store. Review common reasons, accepted offers, pending requests and cases that reached your team. If a customer agreed to a change, verify that the store applied it before counting the order as saved.

## Related guides

- [Playbook library by mission]({% link _journeys/playbook-library-by-mission.md %})
- [How to enable a playbook]({% link _journeys/how-to-enable-a-playbook.md %})
- [How to customize a playbook safely]({% link _journeys/how-to-customize-a-playbook-safely.md %})
- [Order-Update Delight playbook]({% link _journeys/order-update-playbook.md %})
- [Return & Exchange Helper playbook]({% link _journeys/return-and-exchange-helper-playbook.md %})
- [Instant Answers playbook]({% link _journeys/instant-answers-playbook.md %})
- [Smart Recommender playbook]({% link _journeys/smart-recommender-playbook.md %})
- [Custom Agent playbook]({% link _journeys/custom-agent-playbook.md %})
- [Webchat Widget playbook]({% link _captures/webchat-widget-playbook.md %})
- [AI handoff to Inbox]({% link _team/ai-handoff-to-inbox.md %})
- [Inbox and conversations overview]({% link _team/inbox-overview.md %})
- [Response times and response rules]({% link _team/understanding-response-times.md %})
- [Playbook reporting]({% link _analytics-reporting-attribution/playbook-reporting.md %})
