# Vellure: outstanding information before launch

Internal working notes. Not linked from the site and not deployed as a page.

Nothing in this list may be invented, estimated or filled in with
plausible-sounding text. Where a fact is missing, the site leaves it out
rather than guessing. Most of these live in `src/lib/siteConfig.ts` as
`null` values, which the components skip when rendering.

## Google Form order capture

Every submitted order is copied to a Google Form, so an order is recorded even
if the customer never presses send in WhatsApp. Configured in
`siteConfig.orderCapture`; capture is off while `formUrl` is `null`.

**Status: connected and tested end to end from the live site.**

The form is "Vellure orders". Its questions map to the site like this:

| Form question     | Site field            | Required |
| ----------------- | --------------------- | -------- |
| Untitled Question | Full name             | yes      |
| Number            | Phone number          | yes      |
| State             | State                 | yes      |
| LOCAL GOVT NAME   | Local government area | yes      |
| Nearest Bus Stop  | Nearest bus stop      | no       |
| Quantity          | Number of sets        | yes      |

Still worth doing:

- [ ] Delete the three test rows: "TEST - please delete", "ZZ TEST ORDER -
      please delete" and "ZZ LIVE SITE TEST - delete".
- [ ] Rename the first question from "Untitled Question" to "Full name", so
      the responses sheet and the alert emails read properly. Changing a
      question's title does not change its entry id, so nothing breaks.
- [ ] Confirm email notifications are on: Responses tab, three-dot menu,
      **Get email notifications for new responses**.
- [ ] Optional: add a "Subtotal" short answer question if you want the naira
      total in the alert email. The site can then send it.

If a question is ever added as **required**, the site must send it a value or
Google rejects the entire submission silently. The site cannot detect that,
because the post is fire-and-forget. Tell me before adding required fields.

Note that this puts customers' names, phone numbers and the fact that they
ordered an intimate-wellness product into a Google account. Keep the form and
its responses sheet private, and do not share the sheet more widely than
needed.

## Blocking: the order flow does not work until this is set

- [ ] **Business WhatsApp number.** `WHATSAPP_NUMBER` at the top of
      `src/lib/siteConfig.ts` is still `+234XXXXXXXXXX`. Every Place Order
      button builds a `wa.me` link from it, so until it is replaced the order
      form opens a chat with a number that does not exist. This is the single
      highest-priority item.

## Product facts (currently omitted from the page)

For each of Plushé and Silk Drip, in `siteConfig.products.*.details`:

- [ ] Volume per unit (mL or g). A concept image shows "250ml" on a Plushé
      label, but that render is AI-generated and is not a source of truth.
- [ ] Full ingredient list.
- [ ] Directions and dosage.
- [ ] NAFDAC registration number and status.
- [ ] Warnings and contraindications.
- [ ] Allergen information.
- [ ] Suitability (pregnancy, breastfeeding, age limits).
- [ ] Shelf life and storage conditions.
- [ ] Whether the two may be taken together, and on what basis.

## Claims

- [ ] Any substantiation the founder holds for the positioning of each
      product. Until that exists, the page describes Plushé and Silk Drip as
      *offered around* softness/closeness and moisture/comfort, and states
      plainly that this is brand positioning rather than established effect.
- [ ] Legal review of the product descriptions before launch.

Do not add claims that either syrup increases vaginal tissue thickness,
reliably increases lubrication, treats dryness, or improves a relationship.

## Commercial

- [x] Price: ₦25,000 for the set, which contains both Plushé and Silk Drip.
      Set in `siteConfig.pricing.setPrice`. The products are not sold
      separately and no single-product price appears anywhere on the site.
- [ ] Decide whether singles will ever be sold. If so, supply those prices;
      the order form currently offers only whole sets.
- [ ] Delivery fees by zone. The page currently says the fee is confirmed on
      WhatsApp, which is accurate but costs conversions. Publishing a table
      would be better.
- [ ] Delivery timeframes. `siteConfig.delivery.timeframe` is `null`.
- [ ] Payment methods and whether cash on delivery is offered.
- [ ] Refund and returns policy.
- [ ] Registered business name, RC number.

## Content

- [ ] Real customer testimonials. `siteConfig.testimonials` is an empty array
      and the section stays hidden while it is empty. Only add genuine,
      permissioned feedback. Do not write placeholder reviews.
- [ ] Real Instagram handle and email. Both are currently guesses
      (`@vellure.ng`, `hello@vellure.ng`) and are linked from the footer.
- [ ] Final product photography. Everything on the page now is concept
      imagery or stills pulled from the supplied brand video, and the product
      sections label it as a concept rendering.
