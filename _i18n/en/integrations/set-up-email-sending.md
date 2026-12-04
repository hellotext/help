Set up an email sender to send messages from Hellotext using an address on your business domain, such as `support@acme.com`.

You will choose the sender name and address, add three DKIM records and a DMARC record to your domain's DNS settings, and allow time for verification. Once the domain is verified, Hellotext activates the sender's Email channel. Optionally, you can also forward that address's mailbox to Hellotext so the emails customers send to it arrive in the Inbox.

This guide walks through the setup in Hellotext and the changes your domain administrator needs to make. It also explains how to forward your mailbox, reopen the DNS instructions, add another sender, and handle common setup problems.

<div class="note">
  Email sending is available on the Enterprise plan. You need to be an Owner or Administrator of the Hellotext business to configure the sender.
</div>

## Before you start

Have the following ready:

- **The correct Hellotext business.** Choose the business that will send the emails. A sending domain can belong to only one Hellotext business at a time.
- **An active subscription with Email enabled.** If the Email option is unavailable, check your plan with the business owner or Hellotext support.
- **A verified Hellotext account email.** The email address you use to sign in to Hellotext must be verified before you configure an integration.
- **A domain your business controls.** For example, if you plan to send from `support@acme.com`, you need access to the DNS settings for `acme.com`.
- **Permission to add DNS records.** This may be your own access or help from the person or agency that manages your domain.
- **A sender name and email address.** Choose details that your customers will recognize when a message arrives.

Your DNS provider is the service that manages your domain's DNS records. It may be your domain registrar, a service such as Cloudflare, or a provider used by your website administrator. Buying a domain from one company does not necessarily mean that company still manages its DNS.

If someone else manages the domain, you can complete the sender form yourself and share the DNS records with them. They can publish the records without signing in to Hellotext.

### What happens to your existing mailbox?

Your current mailbox and email provider can continue operating while Hellotext sends using your business address. The DNS records in this guide authorize email sending; adding them does not import your mailbox, copy your previous emails, or move incoming mail from your current provider.

You do not need to enter your mailbox password for this setup. Hellotext handles registration of the sending domain and displays the DNS records you need.

Keep your existing incoming-mail routing in place. This wizard does not ask you to change your domain's MX records. If you also want new emails sent directly to an address such as `support@acme.com` to arrive in the Hellotext Inbox, forward that mailbox to Hellotext as described in step 4, **Receive emails in Hellotext**. Your mailbox keeps receiving every email as it does today; Hellotext gets a copy.

## Choose your sender name and address

The sender form contains two fields:

| Field | What to enter | Example |
| --- | --- | --- |
| **Sender name** | The name customers should see alongside the email address. Use your business name, a recognizable team name, or a person's name with the business. | `Acme Support` or `Sofía at Acme` |
| **Sender email** | The full email address you want to send from, using a domain your business controls. | `support@acme.com` |

Enter the complete email address, including the part before `@`. Hellotext derives the sending domain from the address, so there is no separate domain field to fill in.

For example:

| Sender email | Domain Hellotext will ask you to verify |
| --- | --- |
| `support@acme.com` | `acme.com` |
| `sales@acme.com` | `acme.com` |
| `orders@mail.acme.com` | `mail.acme.com` |

Choose the domain deliberately. An address on a subdomain, such as `orders@mail.acme.com`, produces setup instructions for that subdomain. Check the domain shown on the next screen before publishing its records.

A personal address ending in `@gmail.com`, `@outlook.com`, or another provider's shared domain is not suitable for this process: you cannot publish the required records for a domain that provider owns. Use an address on your own business domain.

## 1. Open Email setup

1. Sign in to Hellotext and select the correct business.
2. Open **Settings**.
3. Select **Integrations**.
4. Click **Browse integrations**.
5. In **Communication**, select **Email**.

The first screen is titled **Set up your email sender**.

If Email is visible but unavailable, ask the business owner to check whether the business has Email enabled on its subscription. If you cannot access the setup as a teammate, ask an Owner or Administrator to complete it.

## 2. Add the sender details

1. Enter the **Sender name**.
2. Enter the **Sender email**.
3. Check the spelling of both fields, especially the domain after `@`.
4. Click **Next**.

Hellotext saves the sender and requests the DNS records for its domain. When registration succeeds, the next screen is titled **Verify your sending domain**.

The domain appears in the instructions on that page. Confirm that it matches the address you intended to use. If it is wrong, use **Back** to return to the sender form and correct the address before continuing.

If an error appears on the form, follow the message shown. An invalid address or missing sender name needs to be corrected before you can continue. Domain conflicts and registration errors are covered in the troubleshooting section below.

## 3. Add the DNS records

The **Verify your sending domain** page displays three DKIM records and, below them, a **DMARC** record. Each record has a **Type**, **Name**, and **Value**.

DKIM helps receiving mail services verify that messages sent using your domain are authorized. Publishing the DKIM records is also how the sending service checks your control of the domain.

### Match the fields in Hellotext to your DNS provider

DNS providers use different labels for the same fields. Use this mapping when creating each record:

| In Hellotext | Common label at your DNS provider | What to enter |
| --- | --- | --- |
| **Type** | Type or Record type | Choose **CNAME** for the DKIM records and **TXT** for the DMARC record. |
| **Name** | Name, Host, or Hostname | Use the record name shown in Hellotext, accounting for whether your provider adds the domain automatically. |
| **Value** | Value, Target, Destination, or Points to | Copy the complete value shown for that same record. |

Create each record separately. Keep the name and value from the same record together; do not combine the three values into one entry.

### Publish the DKIM records

1. Open your DNS provider in another browser tab and sign in.
2. Select the domain whose DNS records you need to manage.
3. Open its DNS records section.
4. Add a new record and choose **CNAME**.
5. Copy the **Name** from the first Hellotext record into the provider's name or host field.
6. Copy the matching **Value** into the provider's target or value field.
7. If a TTL field is required, use the provider's default or automatic setting unless your domain administrator has specified another value.
8. Save the record.
9. Repeat the process for the second and third Hellotext records.
10. Review the saved entries and confirm that all three names point to their corresponding values.

Copy the values from your own Hellotext setup page. An example from another guide, another business, or a previous setup may not match the records required for this sender.

### Check whether your provider adds the domain automatically

Some providers expect a full record name; others append the domain to whatever you enter. For example, a name displayed as `example-token._domainkey.acme.com` may need to be entered as `example-token._domainkey` when you are editing the DNS zone for `acme.com`.

Check the resulting full name after saving. It must match the name shown in Hellotext, rather than ending in the domain twice. Preserve the `_domainkey` part and its underscore.

The token in this example is illustrative. Always use your actual record name from Hellotext.

### If you use Cloudflare

Set these CNAME records to **DNS only**. Cloudflare's proxy is for web traffic and should not be enabled for email verification records. See [Cloudflare's proxy limitations](https://developers.cloudflare.com/dns/proxy-status/limitations/) and its [instructions for managing DNS records](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/).

### Add the DMARC record

Below the DKIM records, the page shows a **DMARC** record:

| Type | Name | Value |
| --- | --- | --- |
| **TXT** | `_dmarc.` followed by your sending domain, such as `_dmarc.acme.com` | `v=DMARC1; p=reject;` |

Gmail and Yahoo require a DMARC record from domains that send bulk email, such as campaigns. Without one, your campaigns can land in spam or be rejected. DMARC also tells receiving mail services to reject messages that pretend to come from your domain.

Hellotext does not need the DMARC record to verify the sender, but publish it before you send campaigns.

1. In your DNS provider, add a new record and choose **TXT**.
2. Enter the **Name** shown in Hellotext. If your provider adds the domain automatically and you are editing the zone for `acme.com`, enter `_dmarc` for a sender on `acme.com`, or `_dmarc.mail` for a sender on `mail.acme.com`.
3. Enter the **Value** exactly as shown, without quotation marks unless your provider requires them.
4. Save the record.

Before you publish it, check the following:

- **The domain already has a DMARC record.** Look for an existing TXT record named `_dmarc` on the sending domain whose value starts with `v=DMARC1`. If one exists, keep it and do not add the Hellotext record: a domain with two DMARC records is treated as having none.
- **Other services send email from the same domain.** `p=reject` asks receiving mail services to reject any email from this domain that fails authentication. If your mailbox provider, invoicing system, or another tool also sends from this domain, confirm with your domain administrator that those services are authenticated before publishing. Using a subdomain dedicated to Hellotext, such as `mail.acme.com`, avoids affecting them.

### Preserve your other DNS records

Add the Hellotext records alongside your existing DNS configuration. The wizard does not ask you to replace your website records, change nameservers, or remove records used by your current email provider.

If your provider reports that a record with the same name already exists, compare its type and target with the Hellotext instructions. An exact match may already be in place. If the target differs or you do not know what the existing record is for, ask your domain administrator before replacing it.

Keep the Hellotext records published for as long as you use the sender. They remain part of the domain's email authentication setup after initial verification.

## 4. Receive emails in Hellotext (optional)

After adding the DNS records, return to Hellotext and click **Continue**. The next page is titled **Receive emails in Hellotext**.

Use this step if you want the emails customers send to your sender address, such as new questions written to `support@acme.com`, to arrive in the Hellotext Inbox as conversations. If you only need to send emails, click **Continue** and go to step 5. You can come back to this page at any time.

It works by forwarding: you keep your current mailbox and email provider, and set the mailbox to forward a copy of each incoming email to a private address that Hellotext shows on this page. Your mailbox keeps every email, and you do not change your MX records or share your mailbox password.

<div class="note">
  Receiving emails is part of the Email channel, so it needs the same plan as sending. Forwarded emails become conversations once the sender's domain is verified. Until then, this page only confirms that they are arriving.
</div>

### Copy your forwarding address

The address appears under **Forwarding address** and looks like `in-1kq.0x7f3k9…@replies.hellotext.com`. Use the copy button next to it rather than typing it. Until the first email arrives, the page says that none has been received yet.

<figure class="ht-editorial-visual ht-editorial-visual--screenshot" data-email-figure="forwarding-address" aria-label="Copy the forwarding address">
  <div class="ht-editorial-visual__stage">
    <div class="ht-editorial-visual__image-frame" style="max-width: 679px; width: fit-content; margin: 0 auto;">
      <img class="ht-editorial-visual__image" src="/images/editorial/email-forwarding-20261130/forwarding-address-en.png" srcset="/images/editorial/email-forwarding-20261130/forwarding-address-en.png 4x" width="2645" height="2062" style="width: auto; margin: 0 auto;" loading="lazy" decoding="async" alt="Receive emails in Hellotext page for an example sender, showing its forwarding address, the Change address link and a notice that no emails have arrived yet." />
    </div>
  </div>
  <figcaption class="ht-editorial-visual__caption">Real interface with fictional data: the forwarding address to paste into your mailbox's forwarding settings.</figcaption>
</figure>

Each sender has its own forwarding address. Forward each mailbox to the address shown for its own sender: forwarding `support@acme.com` to the address of a different sender, such as `news@acme.com`, does not set up `support@acme.com`.

Treat the forwarding address like a password. Anyone who knows it can send emails into your Inbox. Do not publish it or share it outside the people who configure your mailbox. If it is exposed, change it as described below.

### Forward from Gmail or Google Workspace

Sign in to Gmail as the mailbox of your sender address, for example `support@acme.com`.

1. Click the settings gear, then **See all settings**.
2. Open the **Forwarding and POP/IMAP** tab and click **Add a forwarding address**.
3. Paste your forwarding address and click **Next**, then **Proceed** and **OK**.
4. Gmail sends a confirmation link to the forwarding address. Because that address belongs to Hellotext, the link appears on the Hellotext page under **Gmail confirmation**, usually within a minute or two. You do not need to reload the page.
5. Click **Confirm in Gmail** on the Hellotext page and confirm on the page that opens. Then go back to Gmail and reload the **Forwarding and POP/IMAP** tab.
6. In that tab, select **Forward a copy of incoming mail to**, choose your forwarding address, keep **keep Gmail's copy in the Inbox**, and click **Save Changes** at the bottom of the page.

Gmail's confirmation appears in its own card below the forwarding address, with the account that asked for it and the **Confirm in Gmail** link:

<figure class="ht-editorial-visual ht-editorial-visual--screenshot" data-email-figure="forwarding-gmail-link" aria-label="Gmail's confirmation link in Hellotext">
  <div class="ht-editorial-visual__stage">
    <div class="ht-editorial-visual__image-frame" style="max-width: 679px; width: fit-content; margin: 0 auto;">
      <img class="ht-editorial-visual__image" src="/images/editorial/email-forwarding-20261130/forwarding-gmail-en.png" srcset="/images/editorial/email-forwarding-20261130/forwarding-gmail-en.png 4x" width="2645" height="1776" style="width: auto; margin: 0 auto;" loading="lazy" decoding="async" alt="Gmail confirmation card below the forwarding address, with the mailbox that asked for it and the Confirm in Gmail link." />
    </div>
  </div>
  <figcaption class="ht-editorial-visual__caption">Real interface with fictional data: the confirmation Gmail sent to the forwarding address, ready to open.</figcaption>
</figure>

Forwarding applies to new emails only; emails you received before turning it on are not forwarded.

#### If your mailbox already forwards to another tool

**Forward a copy of incoming mail to** accepts a single address. If it already forwards to another tool, such as a help desk, leave that setting as it is and forward to Hellotext with a filter instead: in the Gmail search bar, open the search options, enter your sender address in **To**, and click **Create filter**. Select **Forward it to**, choose your forwarding address, and click **Create filter**. Both forwards then keep working.

If you use Google Workspace and Gmail does not let you add a forwarding address, your administrator may have turned off automatic forwarding for your organization. Ask them to allow it. See [Gmail's forwarding instructions](https://support.google.com/mail/answer/10957) for more detail.

### Forward from Microsoft 365 or Outlook

Microsoft 365 blocks forwarding to external addresses by default. Before you create the forward, your Microsoft 365 administrator needs to set **Automatic forwarding rules** to **On** in the outbound anti-spam policy that applies to your mailbox. See [Microsoft's instructions for outbound spam policies](https://learn.microsoft.com/en-us/defender-office-365/outbound-spam-policies-configure).

Then, in Outlook on the web for the mailbox of your sender address:

1. Open **Settings**, then **Mail**, then **Forwarding**.
2. Select **Enable forwarding** and enter your forwarding address.
3. Select **Keep a copy of forwarded messages**, so your mailbox keeps every email.
4. Click **Save**.

If the mailbox already forwards everything to another service, create an inbox rule with the action **Redirect to** your Hellotext forwarding address instead, so both forwards keep working. Use **Redirect to**, not **Forward to**: a forwarded message appears to come from your own mailbox, so Hellotext ignores it and cannot tell which customer wrote it, while a redirected message keeps the customer as the sender.

Microsoft does not send a confirmation link. The Hellotext page shows that the forward works once the first email arrives.

### Check that forwarding works

Until the first forwarded email arrives, the page says **We haven't received any emails at this address yet.** Once one arrives, it shows **Last email received** and how long ago. The page updates by itself.

To test it, send an email from a personal address, not from one of your Hellotext sender addresses, to your sender address. Once the domain is verified, the email appears in the Inbox as a new conversation from your personal address.

### What arrives in the Inbox

- Each email a customer sends becomes a message in that customer's conversation. If no contact has that email address, Hellotext creates one using the name in the email.
- A reply to an email you sent from Hellotext is linked to the email it answers.
- Forwarded emails are handled like any other incoming message: they are assigned, notify your team, and trigger the AI agents and automations that respond to incoming messages.
- Hellotext ignores spam, automatic replies such as out-of-office messages, newsletters and mailing lists, delivery-failure notices, and emails sent from your own Hellotext sender addresses.

### Where customers' replies go

Until forwarding works, a customer who replies to an email you sent from Hellotext replies directly to Hellotext, and the reply reaches the Inbox without passing through your mailbox.

Once Hellotext receives a forwarded email addressed to your sender address, the emails you send from that sender let customers reply to your own address. Their replies arrive in your mailbox first, and the forward brings them to the Inbox. Your mailbox, and any tool it forwards to, sees everything customers write.

Emails you send from Hellotext do not appear in your mailbox's Sent folder.

### Change the forwarding address

If the forwarding address was shared with someone who should not have it, click **Change address** below the address and confirm.

The old address stops working immediately. Replace it with the new one in your Gmail or Outlook forwarding settings right away; Gmail sends a new confirmation link, which appears on the page as before.

Until emails reach the new address:

- Emails you send from Hellotext after the change let customers reply directly to Hellotext, so those replies reach the Inbox.
- Replies to emails you sent before the change still go to your mailbox, which forwards them to the old address. They stay in your mailbox but do not reach the Inbox. Once your mailbox forwards to the new address, new replies reach the Inbox again; check your mailbox for any replies that arrived in between.

## 5. Finish the wizard and allow time for verification

On the **Receive emails in Hellotext** page, click **Continue**.

The final page says **Email sender added** and displays the sender address. Click **Finish** to return to **Integrations**.

<div class="note">
  “Email sender added” confirms that the sender has been saved. The domain still needs to be verified before you can use it to send emails. Clicking Continue or Finish does not bypass verification.
</div>

DNS changes take time to become visible across the internet, although they are usually picked up within a few hours. The sending service checks the records for 72 hours after you add the sender or change its domain, so publish them within that window. If it does not find them in time, verification stops; Hellotext keeps checking the records for 14 days and restarts it as soon as they are right. See [More than 72 hours have passed since you added the sender](#verification-expired).

Hellotext checks pending senders automatically every five minutes. Once the sending domain and its DKIM configuration are verified, Hellotext activates the sender's Email channel. You can close the wizard while this happens; keeping the page open is not required.

If someone else will add the DNS records later, you can finish the wizard after sharing the instructions. The sender will remain unavailable for sending until the records have been published and verification succeeds.

To use the channel after activation, open a customer conversation whose profile has an email address and check the message destination selector for **Email**. A saved integration alone does not confirm that the channel is ready, and a customer profile without an email address cannot provide an email destination.

## Reopen the DNS instructions

You can return to the instructions whenever you need to review the records or share them with your domain administrator:

1. Go to **Settings > Integrations**.
2. Find the email sender by its name and address.
3. Open its three-dot menu.
4. Select **View setup instructions**.

This opens the same **Verify your sending domain** page with the saved DNS records. You do not need to create another sender to retrieve them.

When you open the instructions from the integrations list, **Back** returns to **Integrations**. Click **Continue** to reach **Receive emails in Hellotext**, where you can copy the forwarding address or check whether emails are arriving.

## Edit a sender or add another address

### Change the sender name or address

Go to **Settings > Integrations**, open the sender's three-dot menu, and select **Edit**. Update the fields and click **Next** to save.

Changing the sender name changes the name used for that sender. Changing the part before `@` while keeping the same domain, such as moving from `support@acme.com` to `sales@acme.com`, keeps the same sending domain.

Changing to a different domain starts verification for the new domain. Hellotext disables the sender's existing Email channel during that change. Follow the new DNS instructions and allow the new domain to be verified before relying on that sender again.

Plan a domain change for a time when you can complete the DNS work. If you need to keep both addresses available, add a separate sender instead of replacing the current one.

### Add another sender on the same domain

You can add more than one sender address on a domain within the same Hellotext business. For example, `support@acme.com` and `sales@acme.com` can belong to the same business.

Repeat **Settings > Integrations > Browse integrations > Email** for the additional address. Use a distinct address and review the DNS instructions returned for it. If the required records are already present, leave them in place and allow Hellotext to verify the additional sender.

An existing verified domain does not make the new sender ready at the instant you save the form; Hellotext still checks that sender before activating its channel.

### Remove a sender

From **Settings > Integrations**, open the sender's three-dot menu, select **Delete**, and confirm the deletion in the dialog.

Removing the integration disables its Email channel during cleanup. Coordinate the change with anyone using that sender. When the last sender for a domain is removed, Hellotext also removes its sending registration; adding it again later may require publishing new verification records.

## Troubleshoot email setup

### Email is unavailable in the integrations catalog

Check that you selected the correct business and that its subscription includes Email. Email sending is part of Enterprise. An Owner or Administrator can review the business's subscription or contact Hellotext support if Email should be available.

### The domain is connected to another business account

Hellotext shows **This domain is already connected to another business account.** when another business already has a sender using that domain.

Different addresses on the same domain do not avoid this restriction: `support@acme.com` and `sales@acme.com` still use `acme.com`.

If you manage both businesses, first confirm which one should own the domain. Coordinate removal or changes to all senders using that domain in the previous business before setting it up in the intended business. A domain remains reserved while that business still has another sender using it.

If you do not recognize the other business or cannot access it, contact Hellotext support with the domain and the business where you want to configure it. Repeatedly changing the part before `@` will not resolve a domain ownership conflict.

### Hellotext could not register the sending domain

If the form says **We could not register your sending domain. Please try again.**, check the sender address and try again. If you left the wizard and the sender is already listed under **Integrations**, open **Edit** on that sender to continue its setup.

If the error persists, contact support with the business name, sender address, and approximate time of the attempt. DNS changes cannot fix a registration request that has not produced the required records.

### The instructions page does not show the DNS records

Open **Edit** for the saved sender, confirm the email address, and click **Next** to retry registration. If the three records still do not appear, contact support before adding DNS entries. Use only the records returned by Hellotext.

### You added the records but cannot use Email yet

Check the following with the person who manages your DNS:

- You edited the active DNS provider for the domain shown in Hellotext.
- The three DKIM entries were saved as CNAME records.
- Each name is paired with the value from the same Hellotext record.
- The saved names match Hellotext's full names, including `_domainkey`.
- The provider did not append your domain twice.
- The values were copied in full, without adding `https://`, spaces, or quotation marks.
- Cloudflare records, if applicable, are set to DNS only.
- You are using the latest instructions for this sender, especially after changing or re-adding it.

Allow time for DNS propagation and Hellotext's next verification check. Avoid deleting and recreating the sender just to check its progress; reopen **View setup instructions** instead.

In **Settings > Integrations**, the sender's label shows the result of the latest verification, and its **Troubleshoot** link opens the matching section. Each section explains what the sending service found when it queried your DNS and what to correct.

#### The DKIM records are not in DNS {#dkim-records-not-found}

The sending service looked up the DKIM record names and DNS answered that they do not exist. This usually happens when:

- The records have not been published yet, or were saved as a draft without applying the changes.
- They were added at a DNS provider that is not active for the domain. The active provider is the one named by the domain's name servers (NS), even if the domain was bought from another company.
- A name was mistyped, is missing `._domainkey`, or has the domain repeated, for example `example-token._domainkey.acme.com.acme.com`.
- They were added in the zone of another domain or subdomain.

The person who manages your DNS can look up each full Hellotext name with a DNS lookup tool. For example, `dig CNAME example-token._domainkey.acme.com +short` should return that record's value. If it returns nothing, the record is not yet published where the sending service looks for it.

#### The records exist but are not CNAME records {#dkim-wrong-record-type}

The name exists in your DNS, but not as a CNAME record. This happens, for example, when it is saved as TXT or A. Delete that entry and create it again with **CNAME** as the type, using the same name and value Hellotext shows. A name with a CNAME record cannot have other records with the same name.

#### A record's value does not match {#dkim-wrong-value}

The CNAME record exists, but it points to a different value from the one the sending service expects. Compare each record with **View setup instructions** and check that:

- Each name has the value from its own row; the values were not swapped between records.
- The value is complete, exactly as Hellotext shows it, without `https://`, spaces, or quotation marks.
- You are using the sender's current instructions. If you changed or re-added it, the previous records no longer apply.

#### Temporary error while querying DNS {#dns-temporary-error}

The sending service could not complete the lookup because the DNS server did not answer or had a temporary problem. You do not need to change anything: verification tries again on its own. If the error keeps repeating for hours, ask your DNS provider to check that its servers answer for your domain. The 72-hour window keeps running in the meantime.

#### More than 72 hours have passed since you added the sender {#verification-expired}

The sending service checks the records for 72 hours after you add the sender or change its domain. If it does not find them correctly in that window, verification stops and the sender shows **Verification stopped**. Saving the sender again with **Edit** does not restart it.

From then on, Hellotext checks the three DKIM records once a day for 14 days. As soon as it finds them correct, it restarts verification with the same records, so you do not need to change them, and the sending service checks them again for 72 hours. When the sender is verified, we email the business owner.

For verification to restart:

1. Publish or correct the three DKIM records using the checklist in this section.
2. Check that each name returns its value in a DNS lookup tool.

If 14 days pass without correct records, Hellotext stops checking and emails the business owner. Once you fix them, restart verification yourself:

1. Go to **Settings > Integrations**.
2. Find the email sender by its name and address.
3. Open its three-dot menu.
4. Select **Retry verification**.

You can also retry earlier, without waiting for the daily check.

### Your normal mailbox still receives new emails

That is expected. Forwarding sends Hellotext a copy of each email; your mailbox keeps receiving every email as before. Verifying the sending domain alone does not bring emails into Hellotext: set up forwarding as described in step 4.

### The Gmail confirmation link does not appear

- Check that you pasted the complete forwarding address, using the copy button on the **Receive emails in Hellotext** page.
- Check that you are looking at the page for the same sender whose address you pasted into Gmail.
- If you clicked **Change address**, the previous address no longer works. Add the current address in Gmail.
- If you use Google Workspace and Gmail does not offer forwarding, ask your administrator to allow automatic forwarding.

The link usually appears within a minute or two. If it still does not appear, remove the forwarding address in the **Forwarding and POP/IMAP** tab and add it again; Gmail then sends a new link.

### Forwarded emails do not appear in the Inbox

If the page still says **We haven't received any emails at this address yet.**, the forward is not reaching Hellotext:

- In Gmail, check that the forwarding address is verified and that **Forward a copy of incoming mail to**, or your filter, points to it.
- In Outlook, check that forwarding is enabled. If Microsoft returns an error saying your organization does not allow external forwarding, your administrator needs to turn on automatic forwarding.

If the page shows **Last email received** but no conversation appears:

- The sender's domain may not be verified yet. Forwarded emails become conversations once verification succeeds.
- The email may have been ignored on purpose: spam, automatic replies, newsletters, delivery-failure notices, and emails sent from your own Hellotext sender addresses do not create conversations. Test from a personal address.
- Check that the business's plan still includes Email.

## Information to share with support

For an email setup problem, include:

- The business name in Hellotext.
- The sender email and domain you are trying to use.
- The exact error message or the step where you are stuck.
- Your DNS provider's name.
- When the records were added or last changed, with your time zone.
- A screenshot of the Hellotext DNS instructions and the corresponding saved DNS entries, when relevant.
- For forwarding problems, your mailbox provider (Gmail, Google Workspace, Microsoft 365 or another) and what the **Receive emails in Hellotext** page shows. Do not send the forwarding address itself in an open channel.

This helps support distinguish an account-access issue, a registration problem, and a DNS verification delay. For contact options, see [Contact Hellotext support]({% link _troubleshooting-deliverability/contact-hellotext-support.md %}).

## Related guides

- [Email channel fundamentals]({% link _numbers/email-channel-fundamentals.md %})
- [Setup overview]({% link _integrations/setup-overview.md %})
- [Messaging channels overview]({% link _numbers/messaging-overview.md %})
- [Inbox and conversations overview]({% link _team/inbox-overview.md %})
- [Who can I message? Consent and subscriber status]({% link _audience/consent-and-subscriber-status.md %})
- [Why a message did not send]({% link _troubleshooting-deliverability/why-a-message-did-not-send.md %})
