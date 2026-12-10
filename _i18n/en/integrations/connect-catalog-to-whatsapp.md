Integrating your product catalog with WhatsApp lets you turn the chat into a fully functional sales channel. Once connected, your customers will be able to discover your products directly inside WhatsApp, add items to their cart without leaving the conversation, and complete the checkout right inside the chat using your store’s checkout flow (Shopify, VTEX, WooCommerce, Wix, etc.). Every purchase will generate a real order in your eCommerce platform, just as if the customer had checked out through your website.

This smoother, faster, and frictionless experience usually translates into higher conversion rates and a much more comfortable buying process for your customers.

## Prerequisites

Before connecting your catalog, there are two important things to keep in mind:

1. **First, you must connect your eCommerce platform to Hellotext.**
   This allows Hellotext to sync your products directly from your store. You can integrate Shopify, VTEX, WooCommerce, or Wix.
   If you haven’t done it yet, go to the *Integrations* section inside your Hellotext account and follow the corresponding guide. Before continuing, review [product catalog synchronization]({% link _integrations/product-catalog-sync.md %}).

2. If you already created a catalog previously for Hellotext, you can use it without any issue.
   But if you don’t have one yet, you’ll need to create a new catalog in Meta to use it with WhatsApp.

Here’s how to do it.

## Step 1: Create a new catalog in Meta

If you don’t already have a catalog, this will be your first step. It’s very simple:

Go to your **[Meta Business Manager](https://business.facebook.com/latest/settings/product_catalogs)**.

Make sure your business is selected in the left-hand sidebar.

In the left menu, go to **Data Sources → Catalogs**.

<img src="images/integrations/whatsapp-catalog/en/no-catalog.jpeg" alt="" width="768" />

Click **Add** and select **Create new catalog**.

<img src="images/integrations/whatsapp-catalog/en/add-catalog.jpeg" alt="" width="768" />

Meta will show a popup window. Select **Continue**, even if you already see other catalogs. We want to make sure a fresh new catalog is created.

<img src="images/integrations/whatsapp-catalog/en/modal-continue.jpeg" alt="" width="768" />

In the **Name** field, type **Hellotext Catalog**, leave everything else as is, and click **Next**.

<img src="images/integrations/whatsapp-catalog/en/name-catalog.jpeg" alt="" width="768" />

On the next screen, Meta will ask you to connect an event source (Pixel or SDK).
   This step is **not required for Hellotext**, so click **Skip**.

<img src="images/integrations/whatsapp-catalog/en/step-pixel-skip.jpeg" alt="" width="768" />

Meta will then ask how you want to upload products to the catalog (data feed or manual upload).
   This is also **not necessary**, since Hellotext will sync your products automatically.
   Click **Skip** again.

<img src="images/integrations/whatsapp-catalog/en/step-products-skip.jpeg" alt="" width="768" />

Once you skip those steps, your catalog will be created and you’ll be ready to continue with the WhatsApp connection process.

<img src="images/integrations/whatsapp-catalog/en/catalog-created.jpeg" alt="" width="768" />

This will be the catalog you’ll link during the WhatsApp connection flow.

## Step 2: Connect WhatsApp and link the catalog

Now that your catalog is ready, it’s time to connect your WhatsApp Business number to Hellotext and associate it with the catalog.

1. Visit **[our guide to connect WhatsApp]({% link _integrations/connect-whatsapp.md %})**.

2. Start the regular connection flow.

3. When asked if you want to connect a WhatsApp catalog, select **Yes**.
   If you already created the catalog following this guide, click **“I’ve already created the Hellotext catalog in Meta”** to continue.

4. Begin the flow inside Meta’s Embedded Signup. At some point, Meta will ask if you want to **import a catalog**. Select **Yes**.

5. You will see a list of available catalogs in your Business Manager. Choose **Hellotext Catalog**, the one you created in the previous step.

6. Complete the Embedded Signup process until the end.

After finishing, Hellotext will begin syncing your products automatically. From that moment on, you’ll be able to use them in playbooks, campaigns, Inbox conversations, AI agents, and product recommendations such as [Smart Recommender]({% link _journeys/smart-recommender-playbook.md %}).

## What to expect next?

Once the catalog is connected:

* Your customers will be able to view products and add them to the cart directly inside WhatsApp.
* They’ll be able to pay without leaving the chat.
* The checkout used will be your store’s checkout, and every purchase will generate a real order in Shopify, VTEX, WooCommerce, or whichever platform you have connected.
* You’ll be able to leverage the catalog across all Hellotext features that support it: playbooks, campaigns, AI agents, automatic recommendations, and more.

## When a product in the cart is no longer available

WhatsApp shows the products Meta has in your catalog, and Meta can take a few minutes to catch up with your store. So a customer may add a product that sold out a moment ago. When a cart arrives, Hellotext checks whether each product is still available before preparing the checkout:

* **Everything is available:** the customer gets the checkout link for the whole cart.
* **Some products aren't available:** the link covers only the products that can be bought. The message gives the total without the others and lists each one with the reason: sold out, no longer on sale, or a product we couldn't identify.
* **Nothing is available:** no checkout link is sent. If an AI agent handles the conversation, it tells the customer which products aren't available and offers an alternative.

### Similar products for what was left out

When the link leaves products out, the customer gets a carousel right after it with up to five products they can buy instead. For each product left out, Hellotext looks for:

1. **Other variants of the same product**, such as another size or color.
2. **Similar products from the same category**, priced within 30% of the original, higher or lower, so a low-priced item isn't replaced with an expensive one.

Every suggestion is in stock, on sale and in your WhatsApp catalog, and none of them is already in the customer's cart. When several products are left out, each one gets its share of the carousel. If fewer than two suggestions are found, no carousel is sent, because WhatsApp carousels need at least two products.
