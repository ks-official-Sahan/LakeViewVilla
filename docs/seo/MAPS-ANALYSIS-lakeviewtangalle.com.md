# Search, maps and AI visibility: lakeviewtangalle.com

Audit date: 2026-12-13. Recheck on 2027-01-12.

**Capability tier: Tier 0 (free).** DataForSEO and the Google Maps Platform were not available. There is no geo-grid rank scan, no live GBP API data, no review-velocity data and no search volumes. Search results were checked by hand on google.com and bing.com.

## 1. Why the site does not show for "a two bed villa in tangalle"

**Google has indexed most of the site. Whether it has indexed the page that answers this query is not yet confirmed.** Search Console URL Inspection, as reported by the owner on 2026-12-13:

| Page | Search Console on 2026-12-13 | Next step |
|---|---|---|
| `/`, `/guides` and every `/guides/*` page | On Google | None |
| `/faq` | On Google | None |
| `/villas-in-tangalle`, `/getting-to-tangalle`, `/best-time-to-visit-tangalle`, `/tangalle-itinerary-3-days`, `/tangalle-with-kids` | On Google | None |
| `/stays` (the two-bedroom page) | Not confirmed. "URL is available to Google" is the live-test result, not the index status | Read the status line and "Last crawl" date on the Google index tab; request indexing if it is not on Google |
| `/gallery` | "URL is unknown to Google"; indexing requested | Wait. It is in the sitemap and linked from the home page |
| `/visit` | "Discovered – currently not indexed"; indexing requested | Wait. Google knows the URL but has not crawled it yet |
| `/blog` | "Discovered – currently not indexed" | Request indexing |
| `/goyambokka-beach-accommodation`, `/tangalle-villa-with-cook`, `/tangalle-beaches`, `/hiriketiya-or-tangalle` | New on 2026-12-13 | Request indexing for each |

An exact-sentence search on google.com missed `/faq`, which Search Console shows is indexed. `site:lakeviewtangalle.com` was worse: Google and Bing ignored the operator. Only Search Console is reliable here.

"No referring sitemaps detected" on `/gallery` does not mean the page is missing from the sitemap. It is listed. Google has not yet tied the URL to the sitemap it read.

Even the home page does not rank for the villa's own name yet. The OTAs fill that results page. That is the usual pattern for a domain this new with few links.

The cause is the domain move on 2026-12-02 (ADR 0001):
- The site has been on a new domain for 11 days.
- The lapsed domain sends no redirects, so earlier rankings and links did not transfer.
- Few sites link to the new domain. The Google Business Profile website field is the only link confirmed in this audit; no backlink tool was run.

The site itself is fine technically:
- Every page returns 200 with a self-canonical and `index, follow`.
- Text is rendered on the server.
- The sitemap lists 30 URLs.
- robots.txt allows all crawlers, and AI user agents are not challenged.
- Search Console ownership is verified by a DNS TXT record.
- IndexNow runs after every production deploy.

**Why Google's AI search showed the villa but Gemini did not:**
- **Google AI Overviews and AI Mode** draw on Google Maps and Google Hotels data. The villa's Maps profile (5.0, 37 reviews) and its Booking.com entity are in that data, so the answer can name the villa without the website being indexed.
- **Gemini (inferred, not tested):** it seems to rely more on indexed web pages. For this query, those are OTA pages whose titles say "two bedroom" (Casa Tangalle, Aliya Watunu Hena, Anantara). The villa is also split across several names, so Gemini is less likely to tie a mention to it.
- **ChatGPT search and Copilot** use Bing's index. **Perplexity** uses its own crawler. None of them can cite the site until it is indexed.

## 2. Scores (estimates)

| Area | Score | Main gap |
|---|---|---|
| Indexing | ~70/100 | 20 pages on Google. `/stays` not confirmed. `/gallery`, `/visit`, `/blog` and the 4 new articles are waiting |
| Google Business Profile (public view) | ~75/100 | Address truncated; category "Villa" only. The site now shows the GBP number too |
| Name, address and phone across platforms | ~50/100 | Four or more names, five Expedia/Hotels.com IDs, two phone numbers |
| On-site local signals | ~85/100 | No price anywhere: rates change by season, so this is by choice |
| AI-agent readiness | ~90/100 | llms.txt has no price |
| **Overall maps health** | **~55/100** | |

## 3. Google Business Profile (CID 11049447863332436937)

| Field | Seen | Action |
|---|---|---|
| Name | Lake View Villa Tangalle | OK |
| Website | lakeviewtangalle.com | OK |
| Phone | **071 744 8391** | Done on the site: /visit, the footer, the Markdown copy and the schema now list both numbers. +94 70 116 4056 stays the WhatsApp number. On the GBP, add +94 70 116 4056 as the secondary number. |
| Address | "19/6, Tangalle 82200" | Add "Julgahawalagoda, Kadurupokuna South" to match the site. |
| Primary category | Villa | Keep it. Add "Holiday home" and "Guest house" as secondary categories. |
| Rating | 5.0 (37) | Reply to every review. Ask guests for a review after each stay. |
| Photos | 309 | OK |
| Booking link, attributes, posts, Q&A | Not visible publicly | Add a booking link to /stays. Set the Wi-Fi, AC, kitchen, parking, child-friendly and pets attributes. Seed Q&A from /faq. Post monthly. |

Google also shows **several Google Hotels entities** for this villa, under "Lake View Villa - Tangalle", "Lake View Villa Tangalle" and "Lake View Home Stay Tangalle". Use "Suggest an edit → Duplicate" on the extras, or ask Booking.com and Expedia to fix the feeds that create them.

## 4. Cross-platform presence

| Platform | Status |
|---|---|
| Google Maps | Listed, claimed. Its phone is now on the site too. |
| Bing Places | Not claimed yet. Claim it: it feeds Bing, Copilot and ChatGPT. Steps in `LISTINGS-PACK.md`. |
| Apple Business Connect | Not claimed yet. Claim it: it feeds Apple Maps and Siri. Steps in `LISTINGS-PACK.md`. |
| OpenStreetMap | **Missing.** 29 lodgings within 2 km are mapped; this villa is not. Tags in `LISTINGS-PACK.md`. |
| Expedia / Hotels.com | Five IDs. h102927826 and ho3294690432 are listed as this villa. h111731489, h21381447 and ho685206304 are unverified and may be duplicates. |
| Booking.com, Easyjet and Routard mirrors | Use the old "lake-view-tangalle123" name |
| Trip.com | The address matches, but the street and locality fields are swapped |
| Airbnb | Title "Lake View Villa Retreat–Tropical Escape" differs from the business name |

## 5. Competitors (OpenStreetMap, 2 km radius)

29 mapped lodgings. The nearest are Beach Side Heaven (0.38 km), D2 Goyambokka (0.39 km), Mare Villa and Ranji Homestay (0.53 km), and Anantara Peace Haven (0.59 km). Google Maps lists Sunny Side Villa 4.9 (24), Venus Heaven 5.0 (63) and Blue Point Rest & Villa 5.0 (14) as similar nearby places. Venus Heaven has more reviews; the other two have fewer than this villa.

## 6. Keywords to target

Search results were checked by hand. There is no volume data. A page can only rank after it is indexed.

| Keyword | What ranks now | Chance in 3–6 months | Page |
|---|---|---|---|
| two bedroom villa tangalle / 2 bed villa tangalle | OTAs, Airbnb, Anantara | Medium | /stays |
| villa near goyambokka beach | OTAs only, no host or editorial sites | **High** | /goyambokka-beach-accommodation (built) |
| goyambokka beach accommodation | OTAs | **High** | same |
| villa with cook tangalle | Luxury villa agencies | Medium-high | /tangalle-villa-with-cook (built) |
| best beaches in tangalle / tangalle beaches | Blogs and OTA lists | Medium-high | /tangalle-beaches (built) |
| hiriketiya or tangalle / hiriketiya vs tangalle | Blogs and forum threads | Medium-high | /hiriketiya-or-tangalle (built) |
| family villa tangalle / tangalle with kids | Mixed | Medium | /stays, /tangalle-with-kids |
| lagoon villa tangalle | Dominated by the hotel "Villa Tangalle Lagoon" | Low | /stays |
| tangalle homestay | Booking.com list, Lakpura | Low-medium | / and /faq (alternate name) |
| where to stay in tangalle | OTAs, then blogs | Low now, medium later | /villas-in-tangalle |
| Lake View Villa Tangalle (the name) | OTAs only | **High once indexed** | / |
| things to do / guide topics (Rekawa turtles, Mulkirigala, Hiriketiya…) | Blogs | Medium | /guides/* (already built) |

Questions people ask, to answer on the site:
- Is Goyambokka safe to swim?
- How many days should we spend in Tangalle?
- Should we stay in Goyambokka, Mawella or the town?
- What is the price per night?
- Does the villa have AC and a kitchen? Is there a cook?
- How do we get to Tangalle from the airport?
- When is turtle season at Rekawa?

Content gaps, in priority order:
1. `/goyambokka-beach-accommodation`: built 2026-12-13.
2. `/tangalle-villa-with-cook`: built 2026-12-13.
3. `/tangalle-beaches` and `/hiriketiya-or-tangalle`: built 2026-12-13. They link to the Hiriketiya, Blue Beach Island and lagoon kayaking guides, which already existed.
4. A Goyambokka / Mawella / town comparison on /villas-in-tangalle.
5. No price page: rates change by season. The FAQ and llms.txt say rates vary by dates and the family answers on WhatsApp.

## 7. Schema

The single graph (WebSite, Organization, and VacationRental with an Accommodation inside) is complete and matches the GBP. The VacationRental `telephone` now lists both numbers. These are left out on purpose:
- `aggregateRating`: ADR 0001 explains why.
- `checkinTime`: check-in is at any hour.
- The fixed `identifier`: it must never change.

**The errors Search Console shows on these pages are most likely from crawls made before 2026-12-11.** It reports missing `aggregateRating`, `review` and `additionalType`, an invalid `identifier` type, an invalid `additionalType` value, and an "Unnamed Item". The code that caused the last three (`additionalType: "LodgingBusiness"` and an `identifier` PropertyValue list) was removed on 2026-12-11. A live Rich Results Test of /stays on 2026-12-13 found 5 valid items (Breadcrumbs, Local business, Organization ×2, Vacation rental) and only 2 optional warnings: no `review` and no `aggregateRating`.
- In Search Console, open each affected page and choose "Test live URL". Then choose "Validate fix" on the report.
- If "Test live URL" still shows the `identifier` or `additionalType` errors, the cause is not a stale crawl: report it so the schema can be checked again.
- Ignore the `review` and `aggregateRating` warnings. They are optional, and ADR 0001 rules out marking up third-party ratings. Google also shows vacation-rental results only for its Hotel Center partners.

## 8. Actions

### Done in code
- The /stays opening paragraph is now one self-contained answer AI engines can quote: "Lake View Villa Tangalle is a private two-bedroom villa in Tangalle, Sri Lanka, on a quiet lagoon 600 m from the sea and 1.1 km from Goyambokka Beach…". Every figure is read from `data/`.
- 2026-12-13: the GBP number, +94 71 744 8391, is on the site as a calls-only line next to the WhatsApp number.
- 2026-12-13: four new articles target the gaps in section 6: `/goyambokka-beach-accommodation`, `/tangalle-villa-with-cook`, `/tangalle-beaches` and `/hiriketiya-or-tangalle`.

### Owner tasks (only you can do these), in order

Status on 2026-12-13:
- 2 (Bing Webmaster Tools) is done.
- 3 is done on the site. Add the WhatsApp number to the GBP as its second number.
- The owner is handling 4 and 6.
- For 5 and 7, `LISTINGS-PACK.md` has the exact text to paste.

1. **Critical, today:** in Search Console (`lakeviewtangalle.com`):
   - Use URL Inspection on `/stays`. Read the Google index tab, not the live test: does it say "URL is on Google", and what is the "Last crawl" date?
   - Request indexing for `/stays` (if not on Google), `/blog` and the 4 new articles: `/goyambokka-beach-accommodation`, `/tangalle-villa-with-cook`, `/tangalle-beaches`, `/hiriketiya-or-tangalle`.
   - In Sitemaps, confirm `https://lakeviewtangalle.com/sitemap.xml` shows "Success" with 30 URLs. Resubmit it if not.
2. **Critical:** in Bing Webmaster Tools, import the site from Search Console and submit the sitemap.
3. **Done on the site:** both numbers are listed. On the GBP and every listing, use +94 71 744 8391 for calls and +94 70 116 4056 for WhatsApp.
4. **High:** add the full street address to the GBP, and add secondary categories, attributes and a booking link.
5. **High:** set the website field to `https://lakeviewtangalle.com` wherever a listing allows it: Facebook (both pages), Instagram bio, TripAdvisor, Airbnb profile and the Booking.com/Agoda extranets.
6. **High:** fix the name scatter:
   - Rename "Lake View Homestay" and "lake view tangalle123" listings to "Lake View Villa Tangalle".
   - Ask Expedia Group to merge duplicate IDs.
   - Report duplicate Google Hotels entities.
7. **Medium:** claim Bing Places and Apple Business Connect. Add the villa to OpenStreetMap as `tourism=guest_house` (or `chalet`), with the website and phone.
8. **Decided:** no published rate, because rates change by season. Assistants will say the family answers on WhatsApp.
9. **Medium:** get real links: a TripAdvisor owner profile with the site link, Sri Lankan travel directories, and genuine answers on travel forums and Reddit.
10. **Low:** if `lakeviewvillatangalle.com` comes up for re-registration, buy it and 301 it path-for-path (ADR 0001).

### Next code work, after indexing starts
- Add question-style sections to /stays: "How far is Goyambokka Beach?" and "Is it good for a family of four?"
- Recheck Search Console on 2027-01-12. Look at the queries each new article gets before writing more.

## 9. Expectations

Ranking for "two bedroom villa tangalle" cannot be guaranteed. That results page is OTAs and a resort with years of authority. Expect the following timeline:
- **Weeks 1–4:** after the Search Console steps, `/stays` and the new articles should be indexed and a search for the name should show the site.
- **Months 1–3:** the Goyambokka and guide long-tail terms.
- **Months 3–6+:** the two-bedroom head term. This depends on reviews and links.

## 10. Limits of this audit

This audit could not see:
- Search Console query and click data. The owner reported the index status by hand.
- Live map-pack rankings (no geo-grid scan).
- The GBP's posts, Q&A and attributes.
- Search volumes.
- Booking.com, Expedia, TripAdvisor and Facebook pages, which blocked automated fetches.
- Whether the unverified Expedia IDs are this villa.

No AI assistant was queried directly. The AI-visibility findings come from search results and how each platform is known to source its answers.
