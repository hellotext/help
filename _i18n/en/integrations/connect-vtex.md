When you connect your VTEX store to Hellotext with our Exchange app, you can:

- Sync customer data into customer profiles so Hellotext can use it for segmentation, messaging, playbooks, and reporting.
- Install the Hellotext pixel to track customer activity on your website and turn that activity into signals for attribution, recommendations, playbooks, campaigns, and ROI measurement.

### What you'll need

- A Hellotext account.
- API Base URI (for example: `https://hellotext.myvtex.com/` or `hellotext`)
- A VTEX account
- A VTEX application key and application token

### Setup Authentication

#### VTEX application keys

The My Keys page in VTEX lists all of the internal app keys. To access this page, go to **Account Settings** > and click on **API Keys**, then click on **Generate Key**.

<img src="images/integrations/vtex/en/installation.png" alt="" width="768" />

#### Generate a new application key

Application keys allow the external system to access your account, so your VTEX account must have this role: License Manager / Services access control / Save user.

1. Click the Generate New button.
2. In the Label field, enter the application key's purpose. It will help you identify the Hellotext key easily if you have other internal API keys.
3. Add **Roles** by clicking on it, which grants admin privilege to the API key.
4. Click on Generate.
5. You will see a link generated for the token. Copy the URL and paste it into your browser to obtain the key and the application token.
6. Copy the Key and the Application Token and save them in a safe place. They are only shown once.

#### Add the credentials to Hellotext

1. Log in to Hellotext and go to the business account you want to integrate the VTEX store into.
2. Go to Settings > Integrations and click on New Integration.
3. Choose VTEX in the list of available integrations.

Follow the wizard to set up your account. Make sure you copy and paste the App Key and App Token.

#### Domain Setup

In this step. You will be asked to choose the primary storefront domain for your application when you have many
connected domains connected to your VTEX account. Make sure you choose the exact domain your catalog is hosted on.

Based on the domain you chose, Hellotext will construct Product and SKU urls for the AI Agents.

<a name="sales-channels"></a>

#### Sales Channels

After the domain, the wizard lists your VTEX account's sales channels, also called trade policies. Hellotext imports orders from all your channels. In this step you choose which channels' customers your campaigns and playbooks can contact:

- **Enabled channel**: customers who arrive through that channel can receive your campaigns and playbooks.
- **Disabled channel**: its orders are still imported, but new customers who arrive through that channel don't receive your campaigns or playbooks. A customer who could already receive them because they arrived through another channel still does.

Every channel starts enabled. Your website's channel has the **Website** tag and always stays enabled. Disable the channels others sell through, such as Falabella or Mercado Libre, when their buyers didn't agree to be contacted by your brand.

Under each channel you see who last enabled or disabled it and when. **Enabled by default** marks a channel nobody has chosen yet, and **Disabled by the Hellotext team** one we disabled at your request before this step existed. A channel you add later in VTEX starts enabled.

To continue, check the confirmation box and click **Continue**. By checking it you confirm you're authorized to decide on behalf of your business and accept responsibility for who your campaigns and playbooks reach based on the channels you enable and disable. Hellotext keeps who made each change, when, and from which IP address.

To change your channels after finishing the setup, contact [support](mailto:support@hellotext.com).

<a name="checkout"></a>

#### Checkout Funnel Tracking

The Hellotext pixel tracks activity on the storefront but cannot run inside VTEX's checkout module, which is a separate application. To capture shopper identity during checkout (email, phone, name) and enable abandoned checkout attribution, add the Hellotext checkout script to your store.

1. Go to your admin dashboard on VTEX. i.e. `shop.myvtex.com/admin`. Replace `shop` with your VTEX account name.
2. On the left side, scroll down to **Store Settings** > **Checkout** > click on **Settings**.
3. On the settings page for Checkout, click the **gear icon** on the site configuration you want to edit.
4. Click on the **Code** tab at the top of the page.
5. In the file list, select **checkout6-custom.js**.
6. Paste the following code at the very start of the file, before any code already there, so an error in that code can't stop it from running:

```javascript
// Hellotext Checkout Funnel
(function () {
  var script = document.createElement("script");
  script.src =
    "https://cdn.jsdelivr.net/npm/@hellotext/vtex-checkout@1/dist/funnel.js";
  script.onload = function () {
    Hellotext.initialize("YOUR_BUSINESS_ID");
  };
  document.head.appendChild(script);
})();
```

7. Replace `YOUR_BUSINESS_ID` with your Hellotext business ID, which you can find in Settings > Business on your Hellotext dashboard.

Click Save.

If your store customizes its checkout with the **Checkout UI Custom** app, paste the code in that app instead: go to **Store Settings** > **Storefront** > **Checkout UI Custom**, open the **JavaScript** tab, paste the code and click **Publish**. The app replaces checkout6-custom.js with its own, so code pasted in the file by hand is lost the next time the app publishes. If your developers customize the checkout with the **Checkout UI Settings** app, they need to add the code there, because that app overrides the files edited in the admin.

Once saved, Hellotext will identify shoppers as soon as they enter their email or phone during checkout, even if they do not complete the purchase.

Fore more information. Checkout the source code of <a href="https://github.com/hellotext/vtex-checkout">vtex-checkout</a>.

#### Pixel Installation

In this step, Hellotext detects which technology your VTEX storefront is built on and shows you the matching installation:

- **Store Framework (VTEX IO)**: you install the Hellotext app from your VTEX Admin.
- **Legacy CMS**: you paste the Hellotext script into your store's templates. Follow the steps in [Legacy CMS installation](#legacy-cms).

If the wizard shows an installation that doesn't match your store, use the link below the steps to switch to the other one.

Installing the pixel unlocks insight into what your customers do on the website, including:

- Page Views
- Product Views
- Cart Modifications (additions or removals)
- Order Placement

<a name="legacy-cms"></a>

#### Legacy CMS installation

VTEX doesn't load apps on storefronts built with Legacy CMS, so the Hellotext app never reaches their pages, even when it's installed. Add the Hellotext script to your store's templates instead:

1. In your VTEX Admin, go to **Storefront** > **Layout** > **CMS** > **HTML Templates**.
2. Open the subtemplate that every page includes, such as the header or the one that loads your store's scripts. If there isn't a shared one, repeat these steps for each page template.
3. Paste the following code inside `<head>` or right before `</body>`:

```html
<!-- Hellotext -->
<script>
  ;(function () {
    var script = document.createElement('script')
    script.src = 'https://cdn.jsdelivr.net/npm/@hellotext/vtex-legacy-cms@1/dist/storefront.js'
    script.onload = function () {
      HellotextLegacyCMS.initialize('YOUR_BUSINESS_ID')
    }
    document.head.appendChild(script)
  })()
</script>
```

4. Replace `YOUR_BUSINESS_ID` with your Hellotext business ID, which you can find in Settings > Business on your Hellotext dashboard. The setup wizard shows the code with your ID already filled in.
5. Save the template.

The script tracks page views, product views and cart changes, and identifies shoppers who are logged in. It also shows Hellotext alerts, attributes orders from your Hellotext campaigns, and lets webchat product carousels add items to the cart.

Don't paste this script into the checkout. The checkout uses the script from [Checkout Funnel Tracking](#checkout).

For more information, check out the source code of <a href="https://github.com/hellotext/vtex-legacy-cms">vtex-legacy-cms</a>.

#### Automatic Push installation

The Hellotext VTEX integration also installs and configures Push notifications through its storefront pixel. Push is available on Pro and Enterprise. Complete the pixel installation above; you do not need to upload a separate worker or add another Hellotext.js initialization.

Automatic Push installation works with the Hellotext app on Store Framework stores. The Legacy CMS script doesn't install Push notifications.

If the pixel was installed before Push became available, make sure the Hellotext app is up to date and wait for the updated pixel to reach the live storefront. Follow [Set up Push notifications]({% link _integrations/setup-push-notifications.md %}) for subscription controls and verification.

<a name="affiliate"></a>

#### Affiliate Setup

In this step. You are asked to setup Hellotext as an affiliate on your VTEX account.
This helps Hellotext receive real-time notifications about changes to your catalog, including price change, inventory or
products added and removed from the storefront to help keep recommendations accurate and up-to date.

1. Go to your admin dashboard on VTEX. i.e. `shop.myvtex.com/admin`. Replace `shop` with your VTEX account name.
2. On the left side, scroll down to **Store Settings** > **Orders** > click on **Settings**.
3. On the settings page for Orders, next to **General** tab, click on **Affiliates**
4. Click on **New Affiliate** button on the top-right of the page.

Fill in the Affiliate form with the following information

- Name: **Hellotext**
- ID: Any identifier of your own choosing. VTEX limits identifiers to 3 characters. This helps you quickly identify Hellotext if you have many Affiliates.
- Sales Channel: Choose the sales channel which you want Hellotext to receive notifications from. Type `1` which is your primary Sales channel.
- Note: If you have catalogs on multiple sales channels, you need to repeat this process for all the active sales channels your catalog is on.
- Email: Type in **support@hellotext.com**.
- Search Endpoint: This will be revelaed to you on the Setup Wizard.

Once completed. Click on Save.

For more information view an affiliate <a href="https://help.vtex.com/docs/tutorials/configuring-affiliates">setup on VTEX.</a>

After the connection is ready, review [product catalog synchronization]({% link _integrations/product-catalog-sync.md %}) to verify product identity, variants, prices, images, and availability before launching product-based playbooks.
