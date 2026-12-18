The marketing communication limit sets how many marketing messages each contact can receive in a week. It keeps a customer from getting too many messages from your business, even when several playbooks or campaigns want to reach them at the same time.

If you never changed it, each contact can receive up to **3 marketing messages from playbooks per week** across all channels, and campaigns are left out of the limit.

## Where to set it

1. Go to **Settings** > **Overview**.
2. In the **Marketing communication limit** card, select **Configure**.
3. In **How to apply the limit**, choose **General** or **By channel**.
4. Enter the **Maximum messages per week**: one number in **General**, or one for each channel in **By channel**.
5. Turn on **Also apply to campaigns** if you want campaigns to have their own limit.
6. Select **Save changes**.

The card summarizes the limit your business applies. The change applies as soon as you save it: messages from the last 7 days already count.

## General or by channel

**General** applies one maximum shared across all channels. With a maximum of 3, a contact who got 2 playbook messages on WhatsApp and 1 by email this week gets no other playbook message on any channel until the oldest one is 7 days old.

**By channel** applies a separate maximum to each channel: WhatsApp, Email, SMS, Push, Instagram and Messenger. A WhatsApp message only counts toward the WhatsApp maximum. Channels the card doesn't show, such as Webchat, have no limit.

## How the week is counted

The week is the last 7 days counted back from now, not the calendar week. Each message stops counting 7 days after it was sent, which frees a spot for a new one.

For playbooks, a message already planned for that contact counts from the moment it's planned, before it's sent. That way two playbooks can't take the same free spot.

## Which playbooks follow the limit

The limit applies to proactive sales playbooks, the ones that message customers on their own initiative:

- [AI Cart Saver]({% link _journeys/ai-cart-saver-playbook.md %})
- [Browse Recovery]({% link _journeys/browse-recovery-playbook.md %})
- [Price-Drop Pouncer]({% link _journeys/price-drop-pouncer.md %})
- [Back-in-Stock Pounce]({% link _journeys/back-in-stock-pounce.md %})
- [Low-Stock Pounce]({% link _journeys/low-stock-pounce.md %})
- [Replenishment Driver]({% link _journeys/replenishment-driver-playbook.md %})
- [Cross-Sell Driver]({% link _journeys/cross-sell-driver-playbook.md %})
- [Complete-the-Look]({% link _journeys/complete-the-look-playbook.md %})
- [First-Purchase Driver]({% link _journeys/first-purchase-driver-playbook.md %})
- [Soft Reactivation]({% link _journeys/soft-reactivation-playbook.md %})
- [Dormant Revival]({% link _journeys/dormant-revival-playbook.md %})
- [Anniversary Surprise]({% link _journeys/anniversary-surprise-playbook.md %})
- [Sunset Saver]({% link _journeys/sunset-saver-playbook.md %})

These don't count toward the limit and aren't held back by it:

- Replies to your customers' messages, such as those from support or sales agents.
- [NPS Pulse]({% link _journeys/nps-pulse-playbook.md %}) and satisfaction surveys: a survey isn't a marketing message, and it has its own wait between sends.
- [Birthday Bash]({% link _journeys/birthday-bash-playbook.md %}), which writes once a year.
- Order notices, such as updates and cancellations, and review requests.
- Routes.

Each playbook also keeps its own frequency and timing rules. The limit doesn't replace those rules: it adds to them.

## What happens when a contact reaches the limit

The limit doesn't unsubscribe or block the contact. It only makes playbooks wait or use another channel:

- In **General**, the playbook waits until the contact has room. If the opportunity expires first, it's skipped.
- In **By channel**, if the chosen channel is full, the playbook uses another allowed channel that still has room. For example, with WhatsApp full and room on email, the playbook writes by email. If every channel is full, it waits.

That's why an active playbook may not message a customer even when the signal exists. To review a specific case, use [How Hellotext decides whether a playbook can send]({% link _journeys/how-hellotext-decides-whether-a-playbook-can-send.md %}).

## Campaigns

While **Also apply to campaigns** is off, campaigns have no limit. When you turn it on, campaigns get their own weekly limit, with the same numbers as playbooks:

- The two limits are separate. Campaigns don't use up the playbooks' room, and playbooks don't use up the campaigns'. With a General maximum of 3, a contact can receive up to 3 campaigns and 3 playbook messages in the same week.
- Each campaign counts once per contact from the moment it launches, even if it has several sends.
- In **By channel**, a campaign counts on the channel it's sent on. A campaign on WhatsApp and SMS counts on both, and leaves out a contact who reached the maximum on either of them.
- Campaigns from the last 7 days count as soon as you turn the option on.

When you create a campaign, contacts who already reached the limit are left out. The number of targeted customers and the estimated Meta cost already leave them out. In **Review and confirm**, the **Communication limit** card shows how many customers are left out and why. It only appears when the limit leaves someone out.

The final list is decided when the campaign launches. If you schedule a campaign and other campaigns go out before it, a different number of contacts may be left out than the confirmation showed.

**Seasonal** playbooks choose a channel for each contact: if a contact's channel is full, they use the next allowed channel instead of leaving the contact out.

A contact who got nothing from a campaign stops counting toward the limit:

- If all of their sends failed, they stop counting when the campaign finishes. While the campaign is still running, a retry may still send them the message.
- If they were in the campaign's control group, they never count.

## Frequently asked questions

### Does the limit unsubscribe or block contacts?

No. A contact who reached the limit stays subscribed and can still message you. Playbooks and campaigns write to them again once they have room.

### Do replies to my customers count?

No. Replies to your customers' messages don't count toward the limit and aren't held back by it.

### Why does a campaign target fewer customers than I expected?

If you turned on **Also apply to campaigns**, contacts who already received the maximum number of campaigns in the last 7 days are left out. The **Communication limit** card in **Review and confirm** shows how many.

## Related guides

- [How Hellotext decides whether a playbook can send]({% link _journeys/how-hellotext-decides-whether-a-playbook-can-send.md %})
- [Create a campaign]({% link _campaigns/creating-a-campaign.md %})
- [Who can I message?]({% link _audience/consent-and-subscriber-status.md %})
- [Playbooks and automation overview]({% link _journeys/playbooks-overview.md %})
