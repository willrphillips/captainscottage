# Pinterest pacing and runway

**Written 2026-12-02** by `pinterest-strategist` (monthly run). Previous version: 2026-11-01.

## 1. The recommendation

**2 pins per week, starting the first Tuesday after Will approves a bank (assumed 2026-12-08). Queue runs dry 2027-01-29 at that rate on the 15 in-season pins; 2027-02-09 if all 18 are posted.**

| Scenario | Inventory | Rate | Runway | Dry date (start 2026-12-08) |
|---|---|---|---|---|
| In-season existing pins | 15 | 2/wk | 7.5 wk | **2027-01-29** |
| All existing pins | 18 | 2/wk | 9.0 wk | 2027-02-09 |
| All existing pins | 18 | 3/wk | 6.0 wk | 2027-01-19 |
| Existing + 21 new (section 5) | 39 | 3/wk | 13.0 wk | 2027-03-09 |
| Existing + 21 new | 39 | 2/wk | 19.5 wk | 2027-04-20 |

Last month's plan said 3/wk, conditional on the 21 new pins being written. They were not (queue unchanged, section 3), so the condition failed and the rate drops to 2/wk. **Go to 3/wk only once the bank holds at least 24 usable pins** (8 weeks at 3/wk). On the existing queue no rate above 2.25/wk (18 / 8) clears the 8-week floor, and none above 1.5/wk clears 12 weeks.

## 2. The arithmetic

Counted from `content/pins/*.json`, `src/content/blog/*.mdx` and `content/content-calendar.json` on 2026-12-02.

| Term | Value | Basis |
|---|---|---|
| Posted | 14 pins, 9 URLs | first 2026-08-21, last 2026-09-22 |
| Rejected | 1 | reedville variant |
| Unposted pins that exist | **18** | all `status: draft`: activities 3, area 3, getaway-guide 3, northern-neck-in-fall-from-dc 3, northern-neck-vs-outer-banks 3, what-to-bring 3 |
| Approved (`approvedAt`) among them | **0** | |
| Out of season now | 3 | `northern-neck-in-fall-from-dc`; playbook rule is post ahead of the season, so hold to late July 2027 |
| In-season usable | **15** | |
| Replenishment from new posts | **0 per week** | Will, 2026-08-14: blog slows way down. 5 posts are still `draft: true` (christmas, hot-tub, watermen, reedville-charter, dock-fishing); none is published, so none counted |

```
runway = inventory / max(burn - replenishment, 0.01)

at 4/wk : 18 / 4   = 4.5 wk   under the 8-week floor
at 3/wk : 18 / 3   = 6.0 wk   under (15 in-season: 5.0 wk)
at 2/wk : 18 / 2   = 9.0 wk   clears 8 (15 in-season: 7.5 wk, just under)
at 1.5/wk: 18 / 1.5 = 12.0 wk
with 39 pins: 39/3 = 13.0 wk; 39/4 = 9.75 wk
```

The 15 in-season case sits 0.5 week under the floor at 2/wk. I accept that, because the account has been silent for 10 weeks and a slower rate than 2/wk starts it from a lower base. The real fix is the 21 new pins, not a lower rate.

### Platform ceilings

The per-session cap is retired (`decisions.md`, 2026-10-01). Approving is the batched act; each approved pin becomes a Todoist task due at its own posting time. The ceilings below are the only binding limits.

| Ceiling | Limit | Implied max weekly rate today |
|---|---|---|
| Live per day | 3 | 21/wk |
| Same URL spacing | 5 days | 5 URLs carry in-season unposted pins (6 counting fall): 5 x 7/5 = 7/wk (8.4/wk with fall) |
| Native scheduler | 10 scheduled in 30 days | does not bind while Will posts from Todoist tasks |

Inventory binds at any rate above 2/wk, far below every platform ceiling. The same-URL spacing becomes the tighter platform limit only below about 5 URLs with stock.

## 3. What changed since the last run

| Item | 2026-11-01 plan | Observed 2026-12-02 |
|---|---|---|
| Bank approved | "approve a first bank" | **No.** 0 of 18 have `approvedAt` |
| Posting | restart from 2026-11-03 | **No pin since 2026-09-22: 71 days of silence** |
| Inventory | 18, write 21 more | 18. No new pin file exists in `content/pins/` since the last run |
| Stale dates | re-spread from approval | all 18 `scheduledFor` dates are 2026-10-19 to 2026-11-05, all past. Re-slot, do not post on them |
| Day-90 review | due 2026-11-19 | passed. `content/metrics/` holds only `airbnb-metrics.json`; no Pinterest figures recorded |
| Published posts | 12 earlier | 14. `fall-rockfish-northern-neck`, `wildlife-sightings-hull-creek`, `winter-birding-northern-neck` have no pins |

**The last recommendation was not followed, and the cause is the same as before:** the account is gated on a human approval that has not happened, not on a rate. The rate is moot until a bank is approved. This is the burst-then-silence shape the file exists to prevent: 14 pins in 33 days, then 71 days of nothing.

## 4. Benchmarks

**No verified per-account benchmark was obtained again this run.** Searches on 2026-12-02 for Northern Neck rental Pinterest accounts returned only Airbnb listing pages. A fetch of Pinterest's user search (`pinterest.com/search/users/?q=northern neck virginia`) returned only the word "Pinterest", the same gap recorded in `playbook.md`. I am not naming a handle I did not see. Other accounts' per-pin impressions and clicks are not observable at all.

Material found (searched 2026-12-02), practitioner or vendor, none with a disclosed method:

| Source | Claim | Class |
|---|---|---|
| houfy.com/blog/pinterest-ideas-that-drive-vacation-rental-bookings (Houfy, rental platform) | 2 to 5 quality pins weekly beats a 40-pin dump twice a year (page text as relayed by the search tool; earlier run read 3 to 7/wk on the same page, so treat the number as unsettled) | Vendor rule of thumb |
| lodgify.com blog (Lodgify, rental software) | A few pins a day beats a large batch then weeks of silence | Vendor, no data |
| Tailwind 2025 Pinterest benchmark, part 1 (tailwindapp.com; about 17,000 accounts, general brands, not rentals) | Half of engaging pins were created in the past year; advice is a steady trickle | Vendor study, correlation only |
| Academic paper, iw3c2.org WWW 2017 companion p545 (about 2.6M boards) | Saving comes in sprees separated by long breaks | Not a cadence comparison; not rental-specific |

**Pattern (inference, labelled as such):** the one source aimed at single rentals puts the figure at 2 to 7 per week, and every source agrees steadiness beats bursts. 2/wk sits at the low edge of that range and 3/wk inside it. No source compares sustained against stalled accounts with evidence, so **what sustainable accounts do differently is not answerable from what was observed.** Our own history (section 3) is the only stalled-account case on hand.

**Action for Will or a logged-in session, unchanged:** pull 5 to 8 handles by searching "Northern Neck Virginia", "Chesapeake Bay cottage" and "weekend getaways from DC", and record pins per week, pins per URL, board count and visible gaps by hand.

## 5. Inventory actions

### URLs with no pins (main runway lever)

| URL | Kind | Pins (3 each) | Season fit for December to March |
|---|---|---|---|
| `/amenities` | page | 3 | sauna and hot tub fit winter now |
| `winter-birding-northern-neck` | post | 3 | fits the live winter window |
| `/the-cottage` | page | 3 | evergreen |
| `/photos` | page | 3 | evergreen |
| `/faq` | page | 3 | evergreen, lower search intent |
| `fall-rockfish-northern-neck` | post | 3 | hold to next July |
| `wildlife-sightings-hull-creek` | post | 3 | spring and summer; queue from March |

21 pins. Write in that order. Only the first four rows help the winter window, which is 12 pins and lifts the in-season bank from 15 to 27.

### Variants and old URLs

- **Fourth or fifth variants:** not justified. Only 2 of 80 originals are portrait, so a fourth is a repeat crop. Revisit when new portrait photography exists.
- **New creative for old URLs:** 9 URLs carry posted pins, and the first are now 14 weeks old. Best candidates are `weekend-getaways-from-washington-dc` and `northern-neck-long-weekend-from-dc`: new image, new title, same URL. One such cycle per month is a supply line independent of the blog.
- **Draft posts:** not counted. If published, each adds 3 pins, so Will publishing the five drafts would add up to 15.

## 6. Triggers to revisit

| Change | Trigger |
|---|---|
| Speed up to 3/wk | Approved-and-unposted in-season bank of 24 or more, replenishment counted at 0 |
| Speed up to 4/wk | Bank of 32 or more, and outbound clicks growing month on month |
| Slow to 1.5/wk | In-season bank under 12 with nothing in production |
| Pause and re-ask Will | Bank under 6 (3 weeks at 2/wk) |
| Same-URL spacing binds | Fewer than 5 URLs carry unposted pins |
| Day-90 review | Overdue since 2026-11-19. Needs Pinterest Analytics figures in `content/metrics/pinterest-metrics.json` |

The immediate dependency is not a rate. It is **approving a bank**: 18 drafts, 0 approved, silent for 71 days.

## 7. Open items for a session with Will

1. Approve a bank in CAPCOM so Todoist tasks exist; the queue script re-slots from approval date, so the stale `scheduledFor` values should not be used.
2. Commission the 12 winter-window pins in section 5, then the other 9.
3. `decisions.md` still states 4/wk and a 36-pin inventory. The arithmetic argues for 2/wk and 18. Only a session with Will can amend that file.
4. `pinterest-queue.yml` approved-pin floor of 12 is three weeks at 4/wk; at 2/wk, three weeks is 6.
5. Record Pinterest Analytics figures so the overdue day-90 review can run.
