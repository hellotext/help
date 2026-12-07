Use this guide when customers showed interest in a product and you want Hellotext to tell them automatically when that product is about to sell out.

Low-Stock Pounce is an autonomous conversion playbook. It watches the stock count your store reports, finds the customer profiles that showed interest in the product when it drops to its last few units, checks that the opportunity still makes sense, and sends each of them a short message with the units left.

Its value is timing: the customer hears about the product while it can still be bought, with a real reason to decide now. The only scarcity it mentions is the stock count your store reported. It never invents deadlines, reservations, or restock dates.

It is not a journey route or a clearance campaign. It is a prebuilt playbook with its own configuration, available on the Grow plan and higher.

## What Low-Stock Pounce does

Low-Stock Pounce helps convert interest before the product runs out.

It can:

- Start when a product's stock count drops from more than 5 units to between 1 and 5.
- Find the customers who showed interest in that exact product: it is still on their wishlist, or they added it to a cart or viewed it in the last 14 days.
- Send one message per customer with the product, a link to it, and the units left. With one unit left, the message talks about the last one instead of a number.
- Check again just before sending that the product is still on sale, still low on stock, and not already bought by that customer.
- Let your team review and edit the playbook configuration before enabling it.

A product triggers the playbook once each time it sells down. Going from 5 to 3 to 1 does not send new messages. It can trigger again only after the stock is replenished above 5 and falls back to 5 or fewer.

The exact configuration can vary by account, connected store, and rollout status. Review the generated playbook before enabling it instead of assuming every business has the same options.

## When to use it

Use Low-Stock Pounce when products sell out and customers who were considering them miss out.

It is a good fit when:

- Your catalog has products with limited stock, such as small batches, single sizes, or seasonal items.
- Your store reports stock counts per product or variant, not only whether it is available.
- Customers browse, add to cart, or save products to a wishlist before deciding.
- Product links, images, and prices are current enough to send quickly.
- You want a short, factual nudge, not a broader merchandising message.

Use [Back-in-Stock Pounce]({% link _journeys/back-in-stock-pounce.md %}) when the product is unavailable and the moment you care about is its return. Use [Price-Drop Pouncer]({% link _journeys/price-drop-pouncer.md %}) when the change that matters is price. Use [Browse Recovery]({% link _journeys/browse-recovery-playbook.md %}) or [AI Cart Saver]({% link _journeys/ai-cart-saver-playbook.md %}) when the customer left a product or cart behind and stock is not the issue.

## What it needs before launch

Low-Stock Pounce depends on stock counts, not only on availability. Before enabling it, confirm that Hellotext receives them.

Hellotext reads stock counts from these platforms:

- **Shopify:** product and inventory updates for products whose inventory Shopify tracks.
- **Tienda Nube:** product updates.
- **VTEX:** stock change notifications.
- **Fenicio:** the catalog sync, when your product feed changes.
- **Wix:** inventory updates.

A product needs a known count before it drops. A count Hellotext receives for the first time is never treated as a drop, even if it is already low. A product whose stock is not limited, or that can be sold without stock, has no count and does not trigger the playbook.

Also check that:

- Product names, images, prices, and product links are current.
- Customers' interest is recorded on the right product: wishlist additions, cart additions, or product views.
- The customer profiles with interest signals are subscribed, identifiable, and reachable.
- The channel is connected and ready.
- Customers have consent and are eligible for the channel.
- Purchase or order signals are available, so the playbook can skip customers who already bought.

For setup validation, use [Verify your data and signals after setup]({% link _integrations/verify-data-and-signals.md %}). For custom tracking, use [Tracking events]({% link _developers/tracking-events.md %}).

## How to configure it

Go to **Playbooks**, click **Explore playbooks**, and choose **Low-Stock Pounce**.

Review the playbook cards before enabling it:

- **Outgoing channels:** use automatic selection or choose the allowed channels. This setting does not connect a channel or replace customer consent.
- **Audience:** include or exclude the customer groups that can participate.
- **Discounts:** off by default. The units left are usually reason enough to decide, and a product about to sell out rarely needs a discount. You can turn on store offers, AI incentives, or a coupon created in Hellotext if your business prefers.
- **Tone:** select up to three tones to guide the voice of the message.

Review the result in **Playground**: check the product name and image, the units left, and the action to the product page. A preview helps you review the content; it does not confirm a send or reserve inventory.

Hellotext handles the stock trigger, customer-interest matching, send timing, the stock recheck, and the purchase check automatically. Low-Stock Pounce does not require a prompt, intents, journey steps, waits, or exit conditions. The low-stock limit of 5 units is fixed.

## How it works with nearby playbooks

Use the moment to decide which playbook owns it.

| Customer moment | Better fit |
| --- | --- |
| A product the customer showed interest in is down to its last few units | Low-Stock Pounce |
| A product the customer wanted was unavailable and is back | [Back-in-Stock Pounce]({% link _journeys/back-in-stock-pounce.md %}) |
| A product the customer saw became cheaper | [Price-Drop Pouncer]({% link _journeys/price-drop-pouncer.md %}) |
| Customer viewed an available product but did not add to cart | [Browse Recovery]({% link _journeys/browse-recovery-playbook.md %}) |
| Customer added products to cart or checkout and left | [AI Cart Saver]({% link _journeys/ai-cart-saver-playbook.md %}) or [Cart Saver route]({% link _journeys/cart-saver-route.md %}) |
| Business wants to clear stock with a selected audience once | Campaign |

When a product comes back in stock with only a few units, Back-in-Stock Pounce alerts the customers who were waiting for it. Low-Stock Pounce leaves out anyone who received that restock alert for the same product in the last 3 days, so nobody hears about the same product twice.

## How to test it

Test with a small, realistic case before enabling it broadly.

Use a test customer profile that has channel consent, then:

- Choose a product with a known stock count above 5 units.
- Record an interest signal for that test profile and product: add it to a wishlist or cart, or view it.
- Review the profile activity to confirm the signal belongs to the right profile and product.
- In your store, lower the product's stock to 5 units or fewer.
- Confirm the playbook creates an opportunity for the test profile.
- Confirm the message uses the right product, image, price, link, and units left.
- Confirm the playbook does not send if the stock is replenished above 5 or the product sells out before the send.
- Confirm the playbook does not send if the test customer already bought the product.
- Send a reply and confirm it reaches the Inbox if your team should handle replies.

If tracking is custom, confirm that product identifiers, stock counts, timestamps, and customer identifiers match what Hellotext expects.

## Why it may not send

Enabling the playbook does not guarantee that every low-stock product produces messages.

The playbook may not send when:

- Your platform does not report stock counts, or the product's stock is not limited.
- The stock count was low the first time Hellotext received it, or rose from zero, instead of dropping from above 5.
- The product already triggered the playbook during this sell-down and has not been replenished above 5 since.
- No customer has an interest signal for that product within the window the playbook evaluates.
- The customer received a back-in-stock alert for the same product in the last 3 days.
- At send time, the product sold out, is no longer on sale, or was replenished above 5 units.
- The customer bought the product, or another variant of it, in the last 15 days or after the message was prepared.
- The customer already received a message from this playbook in the last 7 days, or the contact limit for that period was reached.
- The product has no usable link.
- The profile cannot be reached in the selected channel, or the customer unsubscribed or is not eligible.
- The channel, sender, WhatsApp template, or message format is not ready.
- Quiet hours or another send rule delays or blocks the message for longer than the opportunity lasts.

For a step-by-step diagnosis, use [Troubleshoot a playbook that did not trigger or send]({% link _journeys/troubleshoot-a-playbook-that-did-not-trigger-or-send.md %}).

## What to review after launch

During the first days, review:

- Which products triggered the playbook and how many customers each one reached.
- How many messages were sent, skipped, failed, clicked, or converted.
- Whether products were still available when customers clicked.
- Whether product links, images, prices, and units left were correct.
- Replies, opt-outs, and support questions.
- Purchases and attributed revenue in the playbook's report.
- Whether the playbook overlaps with campaigns, Back-in-Stock Pounce, Browse Recovery, or cart recovery.

Tune one thing at a time among the playbook cards: outgoing channels, audience, discounts, or tone. Review the preview after your changes.

## Related guides

- [Playbook library by mission]({% link _journeys/playbook-library-by-mission.md %})
- [How to enable a playbook]({% link _journeys/how-to-enable-a-playbook.md %})
- [How to customize a playbook safely]({% link _journeys/how-to-customize-a-playbook-safely.md %})
- [What are signals?]({% link _journeys/what-are-signals.md %})
- [How Hellotext decides whether a playbook can send]({% link _journeys/how-hellotext-decides-whether-a-playbook-can-send.md %})
- [Troubleshoot a playbook that did not trigger or send]({% link _journeys/troubleshoot-a-playbook-that-did-not-trigger-or-send.md %})
- [Verify your data and signals after setup]({% link _integrations/verify-data-and-signals.md %})
- [Back-in-Stock Pounce playbook]({% link _journeys/back-in-stock-pounce.md %})
- [Price-Drop Pouncer playbook]({% link _journeys/price-drop-pouncer.md %})
- [Browse Recovery playbook]({% link _journeys/browse-recovery-playbook.md %})
- [AI Cart Saver playbook]({% link _journeys/ai-cart-saver-playbook.md %})
- [Playbook reporting]({% link _analytics-reporting-attribution/playbook-reporting.md %})
