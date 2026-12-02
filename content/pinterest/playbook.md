# Pinterest playbook

**Retrieved 2026-12-02.** Third full pass (earlier: 2026-08-08, 2026-11-01). The `pin-writer` follows this file over its own defaults; where they disagree, this wins. Read `content/pinterest/decisions.md` alongside it: that file is what we do, this one is what Pinterest does.

## Sources

| Source | Retrieved | Used for |
|---|---|---|
| help.pinterest.com/article/review-pin-specs | 2026-12-02 | Official file, title, description, safe-zone and video specs (re-fetched, unchanged) |
| posteverywhere.ai/blog/best-time-to-post-on-pinterest | 2026-12-02 | Posting-time study with stated sample and method (vendor) |
| Web search summary of best-time pages (recurpost.com, socialk.it, outfy.com, eclincher.com, postiz.com, timetopost.co, hootsuite via secondhand) | 2026-12-02 | Showing how timing sources disagree; the per-study figures below are from the search summary, not fetched at source except PostEverywhere |
| recurpost.com/best-pinterest-scheduler/best-time-to-post-on-pinterest/ | 2026-11-01 (not re-fetched) | Weekday windows from last run |
| tailwindapp.com/pinterest-marketing/research/2025-benchmark-study-part-three | 2026-11-01 (not re-fetched) | Fresh-pin distribution, timing finding |
| tailwindapp.com/blog/fresh-pin-definition-2025 | 2026-11-01 (not re-fetched) | What counts as fresh |
| tailwindapp.com/blog/can-you-schedule-pinterest-posts-natively | 2026-11-01 (not re-fetched) | 30-day, 10-pin native scheduler cap |
| Search on Pinterest Predicts 2026 / travel planning (business.pinterest.com/en-gb/blog/where-passion-meets-planning-pinterest-travel-bookings, business.pinterest.com/pdf/pinterest-predicts/2026-marketing-playbook/) | 2026-12-02 | Snippets only; pages not fetched. Says travel intent forms months before booking; no lead time in weeks found |
| pinterest.com/visitvirginia/ | 2026-12-02 | Fetch returned no readable content (again) |
| Web search "Pinterest Northern Neck Virginia cottage weekend getaway" | 2026-12-02 | Returned zero Pinterest accounts; only Airbnb listings and local blogs |
| developers.pinterest.com/docs/web-features/rich-pins-overview/ | 2026-08-08 (not re-fetched) | Rich Pins automatic from page metadata |

## What changed since last run

1. **Official specs unchanged** (re-fetched 2026-12-02): description 800, title 100, textbox 250, 20 MB web, safe zones top 270 / left 65 / right 195 / bottom 790 px, still no stated ratio.
2. **Posting times: there is now one vendor study with a disclosed method, and it contradicts last run's evening lean.** PostEverywhere (2,500+ pins, July to October 2026) found 3 to 6 PM poster-local strongest and 6 to 9 PM weakest (7 PM the single worst hour). RecurPost, SocialPilot and Hootsuite lean other ways. The finding is still thin and contradictory, nothing is recommended, but note that our current 20:00 weekday slot sits in the window this one study rates worst. See Posting times.
3. **Day-90 review date (2026-11-19) has passed.** This run did not see its outcome (nothing in the files read records it). If Pinterest Analytics from that review exists, it outranks everything in the timing section.
4. **Accounts to follow: still no verified list.** Same tool limit as last run, now a second consecutive gap. See that section.
5. **Pinterest's own commentary says travel intent forms months ahead of booking**, but gives no figure in weeks (snippets only, not fetched). The 8 to 10 week working rule stays unverified.
6. The Tailwind "fresh pins drive 90%+ of traffic" claim remains untraced to Tailwind's pages. Unverified.

## Format specs, current

| Field | Spec | Source |
|---|---|---|
| Image ratio / size | 2:3, 1000x1500 recommended by third parties. Pinterest's spec page does not state one. | third-party (2026-11-01) |
| File | BMP, JPEG, PNG, TIFF, WEBP. Web upload 20 MB max. Our renders run 50 to 190 KB. | help.pinterest.com, 2026-12-02 |
| Safe zones | Top 270, left 65, right 195, bottom 790 px, as given on the page (same for image and video). | help.pinterest.com, 2026-12-02 |
| Title | 100 characters max. About the first 40 show in feed (one third-party tool; not on the official page). Front-load the keyword. | help.pinterest.com; third party |
| Description | 800 characters max. Not shown in the home or search feed. | help.pinterest.com, 2026-12-02 |
| Textbox | 250 characters max | help.pinterest.com, 2026-12-02 |
| Video pin | 4 seconds to 5 minutes, H.264 or H.265, 9:16 / 1080x1920 recommended (1:2, 2:3, 3:4, 4:5, 1:1 also allowed); MP4/M4V on web | help.pinterest.com, 2026-12-02 |
| Scheduler (native) | 10 scheduled pins at a time, up to 30 days out. Sources disagree: one reports 100 total, one reports 14 days. 10 and 30 appear in the most sources. | tailwindapp.com and others, 2026-11-01 |

Open check: that `scripts/build-pins.mjs` keeps text and the cottage name out of the safe-zone margins. Not verified against the script (no Bash tool).

## Ranking and distribution behavior

- **Fresh pins beat repins, and fresh means a new image.** Tailwind's benchmark (about 1M pins, vendor study, correlation not causation) says maximum distribution comes from a new page with new image, keywords, text and boards. Keeping the URL but shipping a new image and keywords is reported at roughly 64 to 77 percent of that. Basis for distinct variants per post. (2026-11-01, not re-fetched.)
- **Multiple pins per URL is fine** if the images genuinely differ. The 72-hour spacing figure came from one blog and was never verified. Our 5-day same-URL rule stays (see `decisions.md`).
- **Slow starts are normal.** About 20 percent of pins show no impressions after one week; Tailwind advises judging over 2 to 3 weeks. Do not retire a variant on week-one numbers.
- **Keyword placement** (title, board name, description, alt text) is vendor-blog consensus, not Pinterest documentation. Folklore.
- **Video / Idea pins vs static for outbound clicks: unresolved.** No source found compares them on clicks. Static stays primary.

## Cadence

**Pacing is owned by `pinterest-strategist`, not by this file.** (Did not check for `content/pinterest/pacing.md` this run beyond `decisions.md` referencing it.) What follows is the platform ceiling only.

Sources cluster at 3 to 5 pins per day for an established account, with 10 a day as the point where it reads as spam. That is what Pinterest tolerates, not what this account can sustain.

**The rule that was missing, added 2026-08-14 after getting it wrong:** cadence is an inventory problem before it is a platform problem. Multiply the burn rate by the content runway before setting a rate.

```
runway (weeks) = unposted pins / max(burn per week - replenishment per week, 0.01)
```

Under 8 weeks of runway means the cadence is too fast, whatever Pinterest allows. The 2026-08-10 schedule set 2 pins per day against 27 pins and a biweekly blog, which is 14 days of inventory and then silence. Silence after a burst costs more than a slower start, because Pinterest rewards consistency. Corrected 2026-08-14 to one pin every two days.

**Inventory is not only blog posts.** Every indexed evergreen page is a pin destination: `/what-to-bring`, `/getaway-guide`, `/area`, `/activities`, `/the-cottage`, `/amenities`, `/photos`, `/faq`. `/what-to-bring` is a packing list, one of the strongest travel formats on Pinterest. Other levers: a fourth and fifth variant where a genuinely different image exists, and new creative on old URLs, which Pinterest counts as fresh.

Sources suggest 3 to 5 distinct designs per post. We do 3, because the photo library is thin: of 80 originals only 2 are portrait, so every pin is a crop and a fourth variant would start repeating.

## Seasonality

Pinterest is a planning surface, so intent runs **earlier than booking**. Our own booking lead is 38.5 days (`content-calendar.json`), which is when someone books, not when they start looking. Pinterest's business blog says travel intent forms "months earlier" (search snippet, 2026-12-02, page not fetched); no figure in weeks was found.

**Working rule (carried from 2026-08-08, still not re-verified; original source was Pinterest's 2026 brand-moments guide): a seasonally-fit pin goes up 8 to 10 weeks before the experience date.**

| Trip | Pin from |
|---|---|
| Winter quiet, sauna and hot tub | Now (December) through January |
| Spring shoulder season | Mid-January onward (late January at the latest) |
| Summer crabbing, swimming, low boil | March onward |
| Fall weekend, late Sept to Oct | Late July onward |

Today is 2026-12-02: winter pins are at the late edge of the window; spring shoulder-season and early-spring pins are the live lead items. Fall content is out of season.

## Niche patterns

2026 trend reporting points to wellness getaways, nature stays, weekend itineraries, shoulder-season travel and low-logistics trips, which map onto this property. Pinterest Predicts 2026 travel themes found this run ("darecations", "mystic outlands", misty and ethereal places; snippets only) lean adrenaline or fantasy, so they are mostly not our lane; the misty-water-at-dawn imagery is the one overlap, and it is a guess. Formats that carry travel on Pinterest: destination guides, packing lists, road trip plans, seasonal ideas, area guides, food guides, things-to-do lists.

This run again could not retrieve Pinterest search or board pages, so image-composition guidance (interior vs water, overlay or not) is **UNVERIFIED for this niche**. Do not treat earlier generalities as findings.

## Accounts to follow

**Gap, stated plainly, second run in a row: a verified list could not be built.** Pinterest profile pages return nothing through the fetch tool (pinterest.com/visitvirginia/ retried 2026-12-02), and a web search for Northern Neck Pinterest accounts surfaced only Airbnb listings and blogs.

What was seen earlier (search snippets, 2026-11-01, follower counts from a cache described as very old, likely stale):

| Handle | What was visible | What it likely does that we do not (inference, not seen) |
|---|---|---|
| @visitvirginia (Virginia is for Lovers) | 8.4k followers (stale cache) | Statewide board structure by region and season. Not verified. |
| @visitvabeach (Visit Virginia Beach) | 10.1k followers (stale cache) | Destination-board tourism model. Not verified. |

Neither is a single waterfront rental or in the Northern Neck. Monthly viewers is not public for any account, so "high-traffic" cannot be verified from outside, and no ranking is offered. **Recommendation, unchanged: a person with a logged-in Pinterest session pulls 5 to 8 handles by searching "Northern Neck Virginia", "Chesapeake Bay cottage" and "weekend getaways from DC", and records board names, pins per week and title shape by hand.** Do not copy their copy or images.

## Posting times

**The timing evidence is thin and contradictory. Nothing is recommended.** Re-checked 2026-12-02.

- No first-party Pinterest source gives best-time guidance.
- **PostEverywhere** (vendor, fetched 2026-12-02; the only source this run with a stated method): 2,500+ pins scheduled through its tool, July to October 2026; impressions at 3+ days vs the account's own median; poster-local time. Best day Monday (about +22%). Best window 3 to 6 PM, with Tuesday 3 to 6 PM largest (+64%, about 60 pins). Weekends: Saturday 11 AM to 2 PM and Sunday noon to 3 PM (about +20%). **Weakest: 6 to 9 PM, with 7 PM the worst hour (about 12% below usual).** It measures a pin's first days only and says the season a pin targets likely matters more than the hour.
- **RecurPost** (search summary: 2 million pins): 9 AM to 3 PM most consistent, 8 to 10 PM a second wave. Last run's fetched page listed evening windows on every weekday.
- **SocialPilot** (search summary via socialk.it, about 7 million posts): 8 PM, 4 PM, 9 PM, strongest Monday and Tuesday evenings.
- **Sprout Social** (search summary): weekday middays.
- **Outfy** (search summary, 50,000+ users): Sunday to Tuesday best, Thursday and Friday weaker.
- **Hootsuite** (search summary, 2025): 12 PM Tuesday and Friday. **CoSchedule** (secondhand): Sunday 8 PM, unverified.
- Count: five or six sources lean afternoon or midday, three lean evening, and they disagree on weekday. Monday and Tuesday come up most often; Thursday and Friday split. The only shared point is "Monday or Tuesday" and even that is not unanimous. Most are scheduling-tool vendors; only PostEverywhere's method was read.
- Tailwind's benchmark (2026-11-01) reported that posting time did not predict success; consistency and fresh content did (vendor, correlation only).

Whose time zone these windows describe is also unclear for most sources; our audience is US Eastern DC-market, and no source segments by that.

**Consequence for `decisions.md`:** the 20:00 weekday / 10:00 weekend slot table remains a session's guess. Evidence this run does not support it and one methodical source cuts against the 20:00 weekday slot. This is for Will to decide, not for a script; no replacement slot is recommended. Our own Pinterest Analytics are the real evidence.

## What not to do

- Do not post the same image to multiple boards to inflate volume. It is a repin in Pinterest's eyes and it dilutes the fresh-pin advantage.
- Do not stack a post's variants on one day.
- Do not write clever titles. Pin titles are search queries, not headlines.
- Do not use "Hull Creek" in a title or as a keyword. Locked in `CLAUDE.md`, and independently correct here: nobody searches it.
- No hashtag stuffing. Pinterest is not Instagram.
- Do not judge a pin on its first week.

## Open questions for the next run

1. Video or Idea pins vs static for **outbound clicks**. No source separates clicks from impressions.
2. A real competitor sweep, which needs a logged-in session (see Accounts to follow). Second consecutive gap.
3. Whether `scripts/build-pins.mjs` respects the official safe-zone margins.
4. Whether a Pinterest-official source exists for the 10-pin / 30-day scheduler cap.
5. Whether board count matters early. Nothing found.
6. Whether the 2026-11-19 day-90 review produced Analytics data on posting hour; if so it replaces the whole timing section.
7. A Pinterest-official figure for travel planning lead time in weeks (Pinterest Predicts 2026 report, travel section, not fetched this run).

## Our own operating decisions live elsewhere

Batching, the two-dates split, the inverted approve-then-schedule pipeline and the slot-table-is-a-guess note live in `content/pinterest/decisions.md` (moved there 2026-10-01), because this file gets rewritten wholesale by the monthly researcher and those decisions must not be.

**Dated lessons inside the research sections above are institutional memory, not scratch.** Any paragraph carrying a date and a correction (the 2026-08-10 cadence error and its 2026-08-14 fix, in particular) is carried forward by every rewrite of this file, reworded if the facts moved, never dropped.
