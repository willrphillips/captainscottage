# Pinterest pacing and runway

**Written 2027-01-01** by `pinterest-strategist` (monthly run). Previous version: 2026-12-02.

## 1. The recommendation

**1.25 pins per week (5 every 4 weeks), starting Tuesday 2027-01-05. The queue runs dry 2027-03-30.**

This needs a bank approved **and a future date on each pin** (section 2, "Holding the rate"). Without dates, the queue script would post all 15 in-season pins in about 12 days.

| Scenario | Pins | Rate | Runway | Dry date (start 2027-01-05) |
|---|---|---|---|---|
| **Recommended: in-season existing pins** | 15 | 1.25/wk | 12.0 wk | **2027-03-30** |
| In-season, faster | 15 | 1.5/wk | 10.0 wk | 2027-03-16 |
| In-season, last month's rate | 15 | 2/wk | 7.5 wk | 2027-02-27 |
| All existing, out-of-season included | 18 | 2/wk | 9.0 wk | 2027-03-09 |
| With 12 new winter and spring pins | 27 | 2/wk | 13.5 wk | 2027-04-10 |

The rate drops from 2/wk because the usable bank is 15 pins, which at 2/wk is under the 8-week floor. Last month accepted that shortfall on the expectation of 21 new pins. None were written. 1.25/wk is the rate that reaches 12 weeks. **Go to 2/wk once the in-season bank holds 24 pins.**

## 2. The arithmetic

Counted from `content/pins/*.json` and `src/content/blog/*.mdx` frontmatter on 2027-01-01.

| Term | Value | Basis |
|---|---|---|
| Posted | 14 pins, 9 URLs | 2026-08-21 to 2026-09-22 |
| Rejected | 1 | Reedville variant |
| Unposted | **18** | all `status: draft`: activities, area, getaway-guide, northern-neck-in-fall-from-dc, northern-neck-vs-outer-banks, what-to-bring (3 each) |
| Approved among the 18 | **0** | no `approvedAt` |
| Out of season | 3 | `northern-neck-in-fall-from-dc`, hold to late July 2027 |
| In-season usable | **15** | 5 URLs |
| Replenishment from new posts | **0 per week** | Will, 2026-08-14: blog slows way down. 5 posts are still `draft: true` and none is counted |

```
runway = inventory / max(burn - replenishment, 0.01)

at 2    /wk : 15 / 2    =  7.5 wk   under the 8-week floor
at 1.5  /wk : 15 / 1.5  = 10.0 wk   clears 8, short of 12
at 1.25 /wk : 15 / 1.25 = 12.0 wk   recommended
```

### Against the platform ceilings

| Ceiling | Limit | At 1.25/wk | Highest rate it allows |
|---|---|---|---|
| Same URL spacing | 5 days | closest repeat is 4 weeks | 5 URLs x 7/5 = 7/wk |
| Live per day | 3 | 1 | 21/wk |
| Scheduled inside 30 days | 10 | about 5.4 | **10 x 7/30 = 2.33/wk** |

The tightest ceiling is 2.33/wk, so this plan proposes no step above 2/wk. `decisions.md` (2026-10-01) says the 10-in-30 scheduler limit no longer binds because Will posts by hand from Todoist. This run was briefed that it still binds, and this plan follows the briefing. A rate of 3/wk (about 12.9 per 30 days) would need that question settled with Will. It does not affect the current recommendation.

### Holding the rate

`scripts/pinterest-todoist-queue.mjs` re-derives any past date from tomorrow, filling up to 3 a day with 5 days between pins to one URL. All 18 draft dates are past. A simulation of those two rules on the 15 in-season pins puts the last one on **day 12**. Approving in small batches does not fix this, because a batch of 5 different URLs lands within 2 days. The script does keep a future date, so the pins need these dates at or before approval:

| URL | v1 | v2 | v3 |
|---|---|---|---|
| `northern-neck-vs-outer-banks` | 2027-01-05 | 2027-02-02 | 2027-03-02 |
| `/area` | 2027-01-09 | 2027-02-06 | 2027-03-06 |
| `/activities` | 2027-01-12 | 2027-02-09 | 2027-03-09 |
| `/getaway-guide` | 2027-01-19 | 2027-02-16 | 2027-03-16 |
| `/what-to-bring` | 2027-01-26 | 2027-02-23 | 2027-03-23 |

If approval slips, move the whole table by the same number of weeks. I did not check whether CAPCOM lets Will edit a pin's date; if it does not, a session has to write the dates. The pin-writer applies them, not this file.

## 3. What changed since the last run

| Item | 2026-12-02 plan | Observed 2027-01-01 |
|---|---|---|
| Bank approved | approve before 2026-12-08 | **No.** 0 of 18 |
| Posting | 2/wk from 2026-12-08 | **Nothing since 2026-09-22: 101 days** |
| New pins | 21, winter window first | None. Still 18 unposted |
| Day-90 review | overdue | Still overdue (due 2026-11-19). `content/metrics/` holds no Pinterest file |
| Published posts | 14 | 14. `reedville-charter-fishing-guide` and `northern-neck-watermen-culture` carry past dates but are still drafts |
| Benchmarks | none verified | First dated observations, section 4 |

**The last recommendation was not followed.** The blocker is approval, not rate: a lower number posts nothing either until a bank is approved.

## 4. Benchmarks

Looked 2027-01-01, at each account's public feed, `https://www.pinterest.com/<handle>/feed.rss`. It returns at most about 25 recent items with dates.

| Handle | Type | Dates in the feed | What the dates show |
|---|---|---|---|
| @visitvirginia | State tourism | 25 items, 2026-04-23 to 2026-10-05 | 24 items from 04-23 to 06-11 (about 3.4/wk), then one on 10-05 |
| @funinfairfax | DC-area travel blog | 25 items, 2023-07-24 to 2026-04-13 | Clusters (4 on 2023-09-14), long gaps; newest 2 are off-topic retail items |
| @visitmaryland | State tourism | 22 items, 2018-04-28 to 2025-09-23 | 21 on one day, then 1 |
| @marylandscoast | County tourism | 24 items, 2020-12-02 to 2020-12-31 | About 5/wk for a month, nothing newer |
| @visitfairfax | County tourism | 25 items, 2017-05-24 to 2018-09-18 | Spread out, nothing newer |
| @firstcastcabin | Single waterfront cabin | 25 items, 2022-04-30 to 2023-02-05 | 14 on one day (2022-05-20), nothing newer after 2023-02 |
| @northernneck | Regional tourism | 25 items, 2016-03-15 to 2021-03-09 | Small clusters, nothing newer |

**Limits of this reading.** The feed is not a documented measure of posting: it may be incomplete or stale, and it mixes an account's own pins with saves. Pins per URL, board strategy, recycled creative, impressions and clicks were **not observable**.

**Pattern (inference):** none of the 7 feeds shows a steady rate running up to today. Several show clusters followed by silence. So there is no sustained comparable account here to copy, and **what sustainable accounts do differently remains unanswered.** These feeds support planning for steadiness only weakly; they do not support any particular number. The 1.25/wk figure rests on our inventory arithmetic.

A web search for Northern Neck and Chesapeake cottage rental accounts, and one for single-property case studies, found nothing usable.

## 5. Inventory actions

### URLs with no pins

| Order | URL | Pins | Why this order |
|---|---|---|---|
| 1 | `/amenities` | 3 | sauna and hot tub, winter now |
| 2 | `winter-birding-northern-neck` | 3 | live winter window, closing |
| 3 | `/the-cottage` | 3 | evergreen |
| 4 | `/photos` | 3 | evergreen |
| 5 | `wildlife-sightings-hull-creek` | 3 | spring lead starts now; on-image title must not say "Hull Creek" (playbook) |
| 6 | `/faq` | 3 | lower search intent |
| 7 | `fall-rockfish-northern-neck` | 3 | hold to late July |

The first four rows are the 12 pins that lift the in-season bank from 15 to 27 and unlock 2/wk.

### Old URLs and variants

- **Unused variant slots:** the 9 posted URLs have had 14 pins posted. Filling each to 3 allows up to 13 more (9 x 3 = 27, less 14), where a genuinely different image exists. Start with URLs that have only one: sauna, slow weekend, Irvington, Reedville, ospreys (the osprey title also needs the "Hull Creek" override).
- **Fourth or fifth variants:** not justified with only 2 portraits in 80 originals.
- **New creative on old URLs:** after the slots above, one refresh cycle per month, weekend-getaways first.
- **Draft posts:** 3 pins each if published, up to 15. Not counted.

## 6. Triggers to revisit

| Change | Trigger |
|---|---|
| Speed up to 2/wk | 24 or more in-season unposted pins exist and are approved (12 weeks at 2/wk) |
| Above 2/wk | Bank of 36 or more **and** Will settles the 10-in-30 question |
| Slow to 1/wk | In-season bank under 10 with nothing in production |
| Pause and re-ask Will | Bank under 5 (4 weeks at 1.25/wk) |
| Next inventory check | 2027-02-01: if still 15 or fewer written, the 03-30 dry date stands |

## 7. Open items for a session with Will

1. Approve a bank, with the section 2 dates on the pins.
2. Commission the 12 pins in section 5, rows 1 to 4.
3. `decisions.md` still describes 4/wk and 36 pins. The arithmetic now says 1.25/wk and 15.
4. `pinterest-queue.yml` keeps an approved floor of 12, set at 4/wk. At 1.25/wk, 12 pins is about 10 weeks.
5. Record Pinterest Analytics figures so the day-90 review can run.
