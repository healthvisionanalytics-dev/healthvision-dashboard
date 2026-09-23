# HAYAI - Ongoing ASO Tasks (Post-Launch Operating Rhythm)

**Generated:** 2026-09-23 | **Starts:** Thu 2026-11-19 (day after launch) | **Owner:** ASO/growth lead, with support and a medical lead for safety reviews
**Time budget:** Daily 20 min, weekly 1.5 h (Sundays), monthly 3 h (first Sunday of the month), quarterly half a day

---

## Daily (20 min, Sunday to Thursday, plus a 5-min weekend check of 1-2 star and safety reviews)

- [ ] **Reviews:** Reply to every new 1-3 star review using `review-responses.md`. Escalate safety-related ones (T3/T4) to the medical lead the same day.
- [ ] **Stability:** Check crash-free users (target 99.5% or more) and Play Vitals ANR (below 0.47%) and crash rate (below 1.09%).
- [ ] **Data freshness:** Spot-check 3 providers. Are the availability and wait-time timestamps within the freshness threshold? Stale data leads to "misleading" reviews.
- [ ] **Anomalies:** A drop of more than 20% in product-page views or installs day over day means you investigate: listing change, rank drop, outage.

## Weekly (1.5 h, every Sunday, starting Sun 2026-11-22)

- [ ] **Keyword ranks:** Log AR + EN ranks for the top 30 keywords (see `01-research/keyword-list.md`) on both stores, EG storefront. Tools: AppTweak / AppFollow / Sensor Tower / MobileAction, or a manual search on an EG-region device.
- [ ] **Conversion:** Product page view to install CVR, split by source (Search / Browse / Referral) and by locale (ar / en).
- [ ] **Review themes:** Tag the week's reviews by theme (availability accuracy, coverage gaps, AI quality, booking expectation, bugs, privacy). The top 3 themes go to product.
- [ ] **Competitors:** Check Vezeeta, Altibbi (and its AI assistant Sina), Chefaa, Yodawy, CliniDo, Andalusia and Okadoc for listing or screenshot changes and new features (especially anything touching availability, emergency or AI guidance).
- [ ] **A/B tests:** Check running tests for anomalies only. Don't decide early.
- [ ] **Search Ads (if running):** Harvest the search terms report. Queries with installs that aren't in metadata become candidates for the next keyword swap.

## Monthly (3 h, first Sunday: Dec 6 2026, Jan 3 2027, Feb 7 2027, Mar 7 2027 ...)

- [ ] **ASO health score:** Recompute with `.claude/skills/app-store-optimization/aso_scorer.py` using real ratings, keyword and CVR data. Log the trend.
- [ ] **Keyword field iteration (iOS):** Swap out the 3-5 keywords that don't rank in the top 100 after 4 weeks for candidates from the reserve list (`keyword-list.md`, section 5). Ship with the next app version (the iOS keyword field only changes with a new version).
- [ ] **Google description tuning:** Adjust the "When families use HAYAI" questions to reflect the terms that actually bring installs (Play Console, Store performance, Search terms).
- [ ] **Promotional text (iOS)** can be changed any time without review. Refresh it monthly with a real, true update ("Now covering N more hospitals in Alexandria"). Never add unverifiable claims.
- [ ] **What's New:** Every release gets a patient-benefit sentence in AR + EN, not "bug fixes".
- [ ] **Ratings prompt:** Check the timing. Use SKStoreReviewController / Play In-App Review after a *successful* outcome (for example, the user tapped "I found care"), **never** after an emergency flow and never after bad news.
- [ ] **A/B decisions:** Apply winners, log the learnings, and queue the next test.

## Quarterly

- [ ] **Screenshot refresh:** Update the frames to show the newest high-value capability (for example new cities, more partner hospitals, new services).
- [ ] **Localization review:** Egyptian Arabic copy re-read by a native writer. Test Arabizi search terms in Apple Search Ads.
- [ ] **Compliance re-check:** New Apple guideline or Play policy updates (health apps, AI-generated content, data safety). Re-verify every claim in the listing against the current product.
- [ ] **Expansion research:** Saudi Arabia / UAE storefront keyword research (only if the product serves those markets).

## Seasonal Calendar (Egypt)

| Window | Opportunity | Action |
|---|---|---|
| Dec 2026 to Feb 2027 (winter) | Flu, children's respiratory infections, ER crowding | Promo text about knowing ER wait times before you go. In-app event (iOS) / LiveOps (Play) about paediatric ER guidance. |
| Ramadan 2027 (expected about Feb 8 to Mar 9, 2027, estimate) | Fasting with chronic conditions (diabetes, blood pressure), night-time pharmacy and ER access | Submit Ramadan promo text and in-app event by **Sun 2027-01-31** |
| Eid al-Fitr 2027 (about Mar 10, 2027, estimate) | Holiday-weekend clinic closures | "Which hospitals are open during Eid" promo |
| Summer 2027 | Heat stroke, travel to the North Coast | Location-aware "nearest ER on the North Coast" messaging |
| Back to school (Sep 2027) | Children's health, vaccinations | Frame 7/8 refresh for children's health |

## KPI Targets (Estimates to Re-Baseline After Week 1)

| KPI | 30 days (Dec 16 2026) | 90 days (Feb 16 2027) |
|---|---|---|
| Average rating (both stores) | 4.3 or higher | 4.5 or higher |
| Ratings count | 50+ per store | 250+ per store |
| Product page CVR (ar) | At or above the week-1 baseline | +15% over baseline (via A/B wins) |
| Top 10 ranks | Brand "HAYAI" at #1 | 5+ non-brand AR keywords in top 10 (long-tail: سرير عناية مركزة, أقرب طوارئ, بنك الدم ...) |
| Top 50 ranks | 10+ keywords | 25+ keywords |
| 1-3 star reply rate | 100% within 24 h | 100% within 24 h |
