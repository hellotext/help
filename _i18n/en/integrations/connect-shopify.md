If you have a Shopify store, connect it to Hellotext before you launch playbooks, routes, captures, campaigns, or reports that depend on store activity.

By connecting Shopify, Hellotext can create and update customer profiles from commerce activity, receive signals from your store, and help attribute results after messages.

The following activities can be tracked automatically:

- Products viewed.
- Abandoned carts.
- Cart updates.
- Completed orders.
- Updated orders.
- Refunded orders.

With this information, Hellotext can build richer customer profiles, create segments, trigger playbooks or routes, target campaigns, and measure what happens after each message.

## Before you start

Make sure you have:

- Admin access to the Shopify store you want to connect.
- Access to the Hellotext business where the store should appear.
- Permission to install apps from the Shopify App Store.
- Time to run a small test after the connection is complete.

If you will use Shopify checkout opt-in, review that capture setup after connecting the store.

## Connect your Shopify store

From the Hellotext dashboard, go to *Settings* and click *Integrations*.

Click *Shopify*. Hellotext will send you to the Shopify App Store so you can install the Hellotext app.

Click *Install* to add the Hellotext app to your Shopify store. If you are not already signed in to Shopify, Shopify will ask you to sign in first.

Review the permissions requested by the Hellotext app, then click *Install app* to authorize the integration.

After authorization, Shopify redirects you back to Hellotext.

Hellotext shows your store's [sales channels](#sales-channels). Choose which channels' customers your campaigns and playbooks can contact, check the confirmation box, and click *Continue*.

If Hellotext asks whether you want to import existing Shopify customers, choose the option that matches your launch plan. Importing existing customers can help you start with more customer profiles and historical context, but you should still confirm consent before sending messages.

If you start an import, you do not need to wait on the page until it finishes. Complete the flow and return to *Settings* > *Integrations* to check the integration status.

If you see your Shopify store listed as connected, the integration is ready.

<a name="sales-channels"></a>

## Sales channels

Your Shopify store sells through several channels: your online store, point of sale, and apps such as Facebook & Instagram, Google & YouTube, or TikTok. Hellotext imports orders from all your channels. In *Sales channels* you choose which channels' customers your campaigns and playbooks can contact:

- **Enabled channel**: customers who arrive through that channel can receive your campaigns and playbooks.
- **Disabled channel**: its orders are still imported, but new customers who arrive through that channel don't receive your campaigns or playbooks, even if they accepted marketing in Shopify. A customer who could already receive them because they arrived through another channel still does.

Every channel starts enabled. *Online Store*, your online store's channel, has the *Website* tag and always stays enabled. Disable a channel when its buyers didn't agree to be contacted by your brand.

If an app creates orders in your store through Shopify's API, such as an ERP or your own order system, it appears as another channel when its first order arrives, and starts enabled.

Under each channel you see who last enabled or disabled it and when. Once you've decided on some channel, *Enabled by default* marks one nobody has chosen yet.

To save, check the confirmation box and click *Continue*. By checking it you confirm you're authorized to decide on behalf of your business and accept responsibility for who your campaigns and playbooks reach based on the channels you enable and disable. Hellotext keeps who made each change, when, and from which IP address.

### Change your channels later

Go to *Settings* > *Integrations*, open your Shopify store's three-dot menu, and click *Sales channels*. Enable or disable channels, check the confirmation box, and click *Save*.

If you connected your store before this step existed, Hellotext needs one more Shopify permission to see all your channels, and *Sales channels* shows the notice *A Shopify permission is missing*. Click *Update permissions* and approve the permissions in Shopify. Until then, the list shows the channels of the orders we've already received.

## Automatic Push installation

Connecting Shopify through the Hellotext integration automatically installs and configures Push notifications on your storefront. Push is available on Pro and Enterprise. You do not need to upload a service-worker file or add another Hellotext.js initialization.

If your store was already connected, make sure its Hellotext app is up to date and reload the live storefront after the update is available. Then follow [Set up Push notifications]({% link _integrations/setup-push-notifications.md %}) to add subscription controls where needed and verify the setup.

## Verify the connection

Before launching a broad playbook or campaign, run a small end-to-end test.

Check that:

- A test customer profile appears in Hellotext.
- A product view, cart update, order, or other expected activity appears on the right customer profile.
- Products, order totals, cart details, and timestamps look correct.
- The customer profile has consent for the channel you plan to use.
- Reporting and attribution can see the test activity you expect.

Keep reading: [Verify your data and signals after setup]({% link _integrations/verify-data-and-signals.md %}).

## Next steps

After Shopify is connected, use store activity as signals for segments, playbooks, routes, campaign targeting, Inbox context, and reporting.

Useful next steps:

- Review [product catalog synchronization]({% link _integrations/product-catalog-sync.md %}).
- Set up [Shopify checkout opt-in]({% link _captures/shopify-checkout.md %}).
- Review [who you can message]({% link _audience/consent-and-subscriber-status.md %}).
- Choose your [first playbook]({% link _journeys/choose-your-first-playbook.md %}).
- Review the [go-live checklist before you send]({% link _getting-started/go-live-checklist.md %}).
