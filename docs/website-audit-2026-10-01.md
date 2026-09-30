# Website audit implementation — 1 October 2026

The current website was opened from published version 33, commit fd388b642302120af3b19c4cf6c0b732f7d93b0d. The pending September 25 inventory correction is preserved: the withdrawn courtyard cinema villa stays removed.

## Implemented

- POST /api/enquiries writes to the Sites D1 DB binding, with consent, bounded input, prepared statements, duplicate retry protection and a five-request-per-15-minute limit per daily connection hash. No public lead-reading endpoint exists.
- Homepage, buy, sell and contact forms submit to this endpoint. Existing translated draft forms still hand off to the contact page for review and submission.
- WhatsApp links use the existing published contact number 971585414999. One global sticky button covers all pages. Clicking WhatsApp prepares a message; the visitor must press Send.
- Optional Telegram notification integration uses server-only TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID secrets. Neither is configured. New enquiries remain in the enquiries table with notification_status=not_configured. The database can be read by the site's authorized owner through Sites database tools; there is no public admin inbox. Failed notifications are recorded; automatic retry has not been configured.
- Main navigation: Buy, Sell, Developer Stock, Why Dubai, About, Contact. Existing translated pages and language selector remain.
- Palm Jebel Ali resale selection and Frond F entry points immediately follow the hero. Existing developer films are prominent. Hero video now starts on request, reducing initial media loading.
- Advertised AED values remain unchanged in source. Cards use compact million formatting and rounded square feet. Detail pages retain the exact asking price. USD uses the CBUAE reference peg, 3.6725 AED/USD; EUR uses a dated ECB USD/EUR feed and is suppressed when older than seven days or unavailable. These are estimates before exchange fees.
- Resale detail pages include RealEstateListing structured data. Existing RealEstateAgent and Person data remain. The app route is noindex. Alternate section URLs redirect to their real destinations.

## Evidence still needed from the owner

- Public brokerage identity, ORN/BRN, licence/permit details, approved office address and business email. No credentials or licence values were invented.
- Real portraits and an approved introduction video of Mark and Alice.
- Permission-cleared client reviews and completed-deal records. No example transactions were fabricated.
- Evidence supporting advisor-reported sales volumes before presenting them as independently verified achievements.
- Original photography for 10–12 flagship properties, mapped to exact property IDs, with permission to publish. Prior audits found watermarks, furniture or imagery that did not match the requested conditions; these were not altered or substituted.
- A destination domain that the owner controls before any brand-domain migration. Existing domain and canonical URLs are preserved.

Suggested photography handoff for each selected property: exact listing ID, exterior daytime and twilight images, empty interiors, floor plan, drone permission, a short walkthrough, image usage permission, photo date, and current availability confirmation. Developer renders must stay labelled as visualisations.

## Deliberately unchanged

The private community price/migration analysis and villa masterplan remain on hold and unpublished. This change is not a fresh inventory verification. Existing review dates remain visible. The Friday inventory schedule is not modified by this work.

## Runtime references

- https://developers.cloudflare.com/d1/worker-api/prepared-statements/
- https://developers.cloudflare.com/workers/best-practices/workers-best-practices/
- https://core.telegram.org/bots/api#sendmessage
- https://schema.org/RealEstateListing
- https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml
- https://www.centralbank.ae/media/5xmpymzi/fx-swaps-facility-t-c_06-04-2023.pdf
