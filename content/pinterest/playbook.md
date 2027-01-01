# Pinterest playbook

**Retrieved 2027-01-01.** Fourth full pass (earlier: 2026-08-08, 2026-11-01, 2026-12-02). The `pin-writer` follows this file over its own defaults; where they disagree, this wins. Read `content/pinterest/decisions.md` alongside it: that file is what we do, this one is what Pinterest does.

## Read this first

- **A title-overlay pin prints the post title onto the image, and some post titles contain "Hull Creek".** The current `public/pins/crabbers-morning-on-hull-creek-v1.jpg` reads "Crabbing on Hull Creek" in large type (viewed 2027-01-01). That pin is marked posted on 2026-08-21, and `CLAUDE.md` bans the name in headlines and pin titles. The osprey post ("Bird Watching Hull Creek") and the wildlife post ("Wildlife on Hull Creek", no pins yet) have the same problem in `scripts/build-pins.mjs`, which renders `post.title` into v1. Check the live pins, and do not render or post v1 for those three posts until the overlay text can be overridden.
- **The queue has not moved.** 18 pins are `draft`, none has `approvedAt`, and the latest posted date is 2026-09-22 (101 days ago). Nothing in this file matters until a bank is approved.

## Sources

| Source | Retrieved | Used for |
|---|---|---|
| https://help.pinterest.com/en/article/review-pin-specs | 2027-01-01 | Organic pin file, title, description, safe-zone and video specs |
| https://help.pinterest.com/en/business/article/pinterest-product-specs | 2027-01-01 | Ad specs: 2:3, 1000x1500, title truncation |
| https://help.pinterest.com/en/business/article/schedule-pins | 2027-01-01 | Scheduler caps |
| https://create.pinterest.com/fundamentals/ | 2027-01-01 | Pinterest's 45 to 60 day planning advice |
| https://business.pinterest.com/blog/pinterest-brand-moments-guide-2026/ | 2027-01-01 | "Peaks in June, launch in April" |
| https://www.euronews.com/2026/12/10/apprenticetrips-detourcore-and-bringing-the-hotel-home-pinterests-2027-travel-trends | 2027-01-01 | Pinterest Predicts 2027 travel themes (press coverage) |
| https://www.tailwindapp.com/pinterest-marketing/research/2025-benchmark-study-part-three | 2027-01-01 | Fresh-pin distribution (vendor) |
| https://www.tailwindapp.com/blog/fresh-pin-definition-2025 | 2027-01-01 | What counts as fresh (vendor) |
| https://www.tailwindapp.com/pinterest/scheduling-and-publishing | 2027-01-01 | Tailwind on posting time (vendor) |
| https://www.24-7pressrelease.com/press-release/541543/study-of-10807-pinterest-pins-finds-there-is-no-best-time-to-post | 2027-01-01 | URL2Pin timing study (vendor press release) |
| https://posteverywhere.ai/blog/best-time-to-post-on-pinterest | 2027-01-01 | PostEverywhere timing study (vendor) |
| https://post-quest.com/blog/best-time-to-post-on-pinterest | 2027-01-01 | Summary of Sprout, Hootsuite, Later timing claims (secondhand) |
| https://www.pinterest.com/northernneck/, /visitvirginia/, /visitmaryland/, /funinfairfax/, /visitfairfax/, /marylandscoast/, /firstcastcabin/, /NNVHS/ | 2027-01-01 | Accounts (search-index snippets only; direct fetch returns nothing) |
| https://developers.pinterest.com/docs/web-features/rich-pins-overview/ | 2026-08-08 (not re-fetched) | Rich Pins automatic from page metadata |

## What changed since last run

1. **Pin lead time now has a first-party source.** Pinterest says plan 45 to 60 days ahead, and its moments guide says a June peak means an April launch. This replaces the unverified 8 to 10 week rule with "about 8 weeks, never under 45 days".
2. **A second timing study with a stated method (URL2Pin, published 2026-12-23, 10,807 pins) found no best day or hour.** It contradicts PostEverywhere's warning about evenings. Nothing is recommended. Last run's case against the 20:00 slot is now weaker.
3. **Accounts to follow has named handles for the first time.** They come from search snippets of unknown age, so treat follower counts as approximate.
4. **Pinterest's ad spec page states 2:3 and 1000x1500, and says only the first 20 to 25 characters of a title show in feeds.** The earlier working figure was 40, from a third-party tool.
5. **Scheduler cap confirmed on Pinterest's own help page:** 10 scheduled pins, up to 30 days ahead.
6. **Pinterest Predicts 2027 is out** (2026-12-08). Its travel themes are learning trips, detours and hotel comforts at home. None is about waterfront cottages.
7. Organic pin specs are unchanged. The day-90 review (due 2026-11-19) still has no recorded Pinterest figures in `content/metrics/`.

## Format specs, current

| Field | Spec | Source (retrieved 2027-01-01) |
|---|---|---|
| Image ratio / size | 2:3, 1000x1500. Stated on the ads spec page ("taller ratios may be cut off"); the organic spec page states none. | ads spec page |
| File | BMP, JPEG, PNG, TIFF, WEBP; web upload 20 MB max. The ads page lists PNG or JPEG. Use JPEG. | both spec pages |
| Safe zones | Top 270, left 65, right 195, bottom 790 px, as given on the page. The canvas size these apply to is not stated. | organic spec page |
| Title | 100 characters max. Put the search phrase in the **first 20 to 25 characters** (the ads page's truncation figure; organic may differ). | both spec pages |
| Description | 800 characters max. Not shown in the home or search feed. | organic spec page |
| Text on image | 250 characters max ("textbox"; carried from 2026-12-02) | organic spec page |
| Video pin | 4 seconds to 5 minutes, H.264 or H.265, 9:16 / 1080x1920 recommended; MP4 or M4V on web | organic spec page |
| Scheduler (native) | 10 scheduled at a time, up to 30 days ahead | help schedule-pins |

**Safe zones against our renderer.** The v1 title block in `scripts/build-pins.mjs` sits in roughly the bottom third of a 1000x1500 canvas, inside the 790 px bottom margin as literally written. The figures look sized for a taller full-screen canvas (an inference), and the pin viewed renders legibly. Check one live pin on a phone before changing the layout.

## Ranking and distribution behavior

- **Fresh pins beat repins, and fresh means a new image.** Tailwind (1M+ pins, 17k+ accounts, vendor, correlation only): new images on a repeated URL kept 64% of original distribution by the 11th to 25th pin; the same image and URL kept 11%. Its fresh-pin definition page puts same URL with new image, keywords and text at about 64 to 77%, and same image with new text at about 11 to 35%.
- **Multiple pins per URL is fine** if the images differ. Our 5-day same-URL rule stays (see `decisions.md`).
- **Slow starts are normal.** About 20% of pins show no impressions after a week (Tailwind). URL2Pin reports pins under 30 days old earned about a third to a half of the outbound clicks of older pins. Do not retire a variant in its first month.
- **Keyword placement** (title, board name, description, alt text): vendor consensus. Tailwind names titles, descriptions and alt text. No weights are published.
- **Video vs static for outbound clicks: unresolved.** No source found compares them. Static stays primary.
- **AI labels.** Pinterest labels AI-modified images (https://www.socialmediatoday.com/news/pinterest-adds-labels-ai-generated-content/746792/, search summary, 2027-01-01). Our pins are real photos. Keep it that way.
- The older claim that fresh pins drive "90%+" of traffic remains untraced. Tailwind's page says "most".

## Cadence

**Pacing is owned by `pinterest-strategist`** (`content/pinterest/pacing.md`; its 2026-12-02 version says 2 a week). What follows is platform context only.

URL2Pin reports reach per pin peaking at 11 to 20 a day. It is not a target for an account with 18 pins in stock.

**The rule that was missing, added 2026-08-14 after getting it wrong:** cadence is an inventory problem before it is a platform problem. Multiply the burn rate by the content runway before setting a rate.

```
runway (weeks) = unposted pins / max(burn per week - replenishment per week, 0.01)
```

Under 8 weeks of runway means the cadence is too fast, whatever Pinterest allows. The 2026-08-10 schedule set 2 pins per day against 27 pins and a biweekly blog, which is 14 days of inventory and then silence. Silence after a burst costs more than a slower start, because Pinterest rewards consistency. Corrected 2026-08-14 to one pin every two days.

**Inventory is not only blog posts.** Indexed evergreen pages are pin destinations too (`/what-to-bring`, `/getaway-guide`, `/area`, `/activities`, `/the-cottage`, `/amenities`, `/photos`, `/faq`). New creative on old URLs counts as fresh. We make 3 variants per post because the photo library is thin (2 portraits in 80 originals).

## Seasonality

Pin planning runs ahead of booking. Our booking lead is 38.5 days (`content/metrics/airbnb-metrics.json`, dated 2026-05-15); that is when people book, not when they start looking.

- Pinterest: "plan your content calendar 45 to 60 days in advance" (fundamentals page).
- Pinterest: "If the moment peaks in June, launch in April", and keep a presence through the planning window (moments guide).

**Working rule: pin about 8 weeks before the experience date, never less than 45 days, and earlier is fine.** Applied from 2027-01-01, 45 to 60 days ahead is mid-February to early March.

| Trip | Pin from | Status today |
|---|---|---|
| Winter quiet, sauna, hot tub, winter birding | October to November | Late. Post what exists now, it can still catch February stays and next winter |
| Spring shoulder season, ospreys returning | January | **Live lead item** |
| Memorial Day, early summer, cownose rays | February to March | Next |
| Summer crabbing, swimming, low boil | March to April | Render in February |
| Fall weekend, rockfish | Late July | Hold |

## Niche patterns

Pinterest Predicts 2027 travel themes: "Apprenticetrips" (learning a craft), "DetourCore" (taking the long way; searches for small-town diners up 55%, road-trip activities up 40%) and hotel comforts at home. These are platform-wide. The only plausible fit is DetourCore for a drive-to peninsula of small towns, which is an inference worth one pin variant, not a strategy.

Image composition for this overlap (water vs interior, overlay or not) is **UNVERIFIED**. Pinterest search and board pages still cannot be fetched. Our own v1 / v2 / v3 click data is the way to answer it.

## Accounts to follow

Looked 2027-01-01. **All numbers are from search-engine snippets of unknown and sometimes very old age.** Direct fetches of profiles returned nothing. "High-traffic" cannot be verified: no monthly-view figure was seen for any account, and pins per week, title shape and reuse of old URLs were not visible for any of them. The last column is what was visible that we do not have.

| Handle | Followers seen | What it is | What was visible that we do not do |
|---|---|---|---|
| @visitvirginia | 8.4k, about 1.1k pins | State tourism | Sections by trip type: Virginia Outdoors, Holidays, Historic Spots, Family Vacations, Road Trips, Foodie Travel |
| @visitmaryland | 3.9k | State tourism, same Bay | Seasonal boards (e.g. Maryland Halloween) |
| @funinfairfax | about 3.3k; one travel board of about 475 to 520 pins | DC-area blog covering Virginia getaways, closest to our drive market | One deep Virginia travel board; round-up pins such as "Weekend Getaways From Washington DC" |
| @visitfairfax | 628 | County tourism | Boards by visitor intent: Play, Eat and Drink, Stay, Events, Nature |
| @marylandscoast | 466 | Worcester County tourism | A dedicated Birding board and a food board |
| @firstcastcabin | 169 | Single waterfront cabin rental (East Texas), closest to our property type | Many small boards, including decor and dock-idea boards and a local-area board ("Discover Caddo Lake"); video pins |
| @northernneck | 88 | Northern Neck Tourism | Town board (Colonial Beach). Worth following as the regional official account |
| @NNVHS | not seen | Northern Neck historical society | History subjects |

Only @visitvirginia, @visitmaryland and @funinfairfax look sizeable. Nothing found shows that any of these is active this month. **Will, or anyone logged in to Pinterest, can confirm activity and pins per week.** Do not copy their copy or images.

## Posting times

**The timing evidence is thin and contradictory. Nothing is recommended.** Re-checked 2027-01-01. No first-party Pinterest source gives a best time.

- **URL2Pin** (vendor press release, 2026-12-23): 10,807 pins, 378 accounts, measured 30+ days after posting, day comparison on the 85 accounts with enough data. Every weekday landed 98 to 103% of the account's typical pin; morning 100%, afternoon 100%, evening 98%. Observational; first hours not measured.
- **PostEverywhere** (vendor): 2,500+ pins, July to October 2026, impressions at 3+ days. Afternoon best (3 to 6 PM), 7 PM worst (about 12% below).
- **Sprout Social** (all networks, via post-quest): Tuesday to Thursday, 10 AM to 1 PM.
- **Hootsuite** (all networks, via post-quest): 12 PM Tuesday and Friday.
- **Later** (method undisclosed, via post-quest): 8 to 11 PM Tuesday to Friday; 9 AM to 12 PM weekends.
- **Tailwind** (vendor): "Timing didn't predict success" (quoted by post-quest); its own page says the best time differs by account.

Count: two sources say timing does not matter much (URL2Pin, Tailwind), three lean midday or afternoon, one leans evening. None segments by US Eastern or by travel.

**Consequence for `decisions.md`:** the 20:00 weekday / 10:00 weekend slots remain a session's guess. The larger and longer-window study suggests they cost little. Our own Pinterest Analytics are the evidence that would settle it.

## What not to do

- Do not post the same image to several boards to add volume.
- Do not stack a post's variants on one day.
- Do not write clever titles. Pin titles are search queries.
- Do not use "Hull Creek" in a title, in on-image text, or as a keyword. Locked in `CLAUDE.md`.
- No hashtag stuffing.
- Do not judge a pin on its first week.
- Do not post on the stale `scheduledFor` dates carried by the draft pins; re-slot from approval.

## Open questions for the next run

1. Did the posted crab and osprey v1 pins carry "Hull Creek" on the image as published? Needs a look at the live account.
2. Pinterest Analytics for the pins already posted (impressions, saves, outbound clicks). Outranks every outside study here.
3. Activity, pins per week and title shape for the accounts above (needs a logged-in session).
4. Video vs static for outbound clicks.
5. Whether the safe-zone figures apply to a 2:3 organic pin.
6. Whether the first 20 to 25 character truncation applies to organic pins.

## Our own operating decisions live elsewhere

Batching, the two-dates split, the inverted approve-then-schedule pipeline and the slot-table-is-a-guess note live in `content/pinterest/decisions.md` (moved there 2026-10-01), because this file gets rewritten wholesale by the monthly researcher and those decisions must not be.

**Dated lessons inside the research sections above are institutional memory, not scratch.** Any paragraph carrying a date and a correction (the 2026-08-10 cadence error and its 2026-08-14 fix, in particular) is carried forward by every rewrite of this file, reworded if the facts moved, never dropped.
