# Marketing communication limit

## Source and state before editing

- New article key: `journeys/marketing-communication-limit.md`. Routes: `/marketing-communication-limit` and `/es/limite-de-comunicaciones-comerciales`.
- Edited articles: `journeys/how-hellotext-decides-whether-a-playbook-can-send.md` and `campaigns/creating-a-campaign.md`. Their pre-edit bodies are preserved byte for byte under `originals/marketing-communication-limit/`. SHA-256:
  - `how-hellotext-decides-whether-a-playbook-can-send`: Spanish `516241e2cba90b5ecf135a9e4256d0b26e7835c98aaa0414b1bcff93d13f347e`; English `b262ffb7a638d4320a0c18aed04be9f8043eac071fd217551f2633c22af4ca6a`.
  - `creating-a-campaign`: Spanish `d90c8aa0055195ff15644a9197e0bdff9465926dd3b82a70822db6346d88e755`; English `0169daac79dc25b5364287d9f48835519617c050c4d638855a206e763e3cf49a`.
- Started from Help `origin/main` at `a88a1650` on `communication-limit`. Titles, slugs, anchors, figures and publication state of the edited articles are preserved; each translation gained one paragraph and one list item or link.

## Reader task and article-specific plan

A merchant sets how many marketing messages each contact can receive per week in **Ajustes > Resumen > Límite de comunicaciones comerciales** (Rails issue 6437). They need to know where to set it, what General and By channel mean, how the week is counted, which playbooks it applies to, what happens when a contact is full, and how campaigns behave when **Aplicar también a campañas** is on.

1. New guide in the foundations group, next to "How Hellotext decides whether a playbook can send": settings steps with the card's exact labels, the two modes, the rolling 7-day window, the playbooks that count (the Rails `Playbook::PROACTIVE` list minus NPS and Birthday Bash) and those that don't, what playbooks do at the limit, and the campaign cap.
2. Campaign behavior as the Rails PRs implement it: a separate cap with the same numbers; one count per campaign from launch; a WhatsApp and SMS campaign counts on both; the audience count, Meta cost and the confirm page's **Límite de comunicaciones** card leave held-back contacts out; Seasonal playbooks use the next channel; failed recipients stop counting once the campaign finishes; control-group recipients never count.
3. Section 5 of "How Hellotext decides whether a playbook can send" names where the aggregate contact limit is set and links the guide. "Create a campaign" lists the confirm page card in its review checklist and links the guide.
4. Visuals: a screenshot of the configured card (By channel, campaigns on) and of the confirm page card would help. The card's campaign wording and the confirm page card ship in Rails PRs #7927 and #7928, which aren't deployed, so both captures are pending. The text names every control and label.
5. No recipient example: the limit decides whether and where messages go and sends nothing itself.
6. Spanish written first and English adapted. Rails PRs #7927 and #7928 should merge and deploy before this Help PR is published.

## Checkpoint

The production-mode Jekyll build and `script/verify_security_headers.rb` passed with Ruby 3.3.12 (3.3.6 is not installed locally; the build needs a UTF-8 locale). Both routes render with no unrendered Liquid, the two edited articles link the guide in each language, the guide appears in the playbook guides' side navigation, and `docs/` is absent from `_site`.

Pending: browser review at desktop and mobile widths on the Netlify deploy preview, and the two captures above.
