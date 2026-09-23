# HAYAI ASO Master Action Plan

> **Update 2026-09-23:** launch confirmed for **Thu 1 Oct 2026**. The 8-week schedule below is superseded by `04-launch/timeline-launch-oct1.md` (8-day plan). Pre-launch A/B tests, pre-registration and Search Ads keyword validation move to after launch.


**Generated:** Wed 2026-09-23
**Platform:** Apple App Store + Google Play Store
**Market:** Egypt (storefront EG). Arabic (primary listing) + English (secondary).
**Status:** Pre-launch. **Target launch: Wed 2026-11-18 (8 weeks, ADJUSTABLE).** To move it, shift every date by the same offset (`04-launch/timeline.md`).
**ASO Health Score:** not scorable yet (no live listing, ratings or rankings). Re-score on Wed 2026-12-16 with `aso_scorer.py`.
**Priority Level:** High
**Estimated timeline:** 8 weeks to launch, then 90 days of optimization (through Tue 2027-02-16)

---

## Overview

HAYAI enters an Egyptian health-app market that is crowded at the **transaction** end (booking: Vezeeta 5M+ installs; pharmacy: Chefaa, Yodawy, Elezaby) and at the **Q&A** end (Altibbi and its AI assistant Sina, Ada). It is **empty in the middle**: nobody helps a patient or caregiver who doesn't know *what* they need, *where* care is actually available, and *how long* the wait is. Store search data fetched today confirms it. On the EG storefront, "مستشفى" / "hospital" / "طوارئ" return mostly **games**, single-group Gulf hospital apps or a static emergency phone list. No listing targets ICU (عناية مركزة) or waiting time (وقت انتظار).

**Strategy:** Lead every metadata field with **navigation, availability, emergency and hospital-finding**. Keep doctor-booking and pharmacy terms secondary. Win Egyptian Arabic search with colloquial, correctly tokenised copy. Stay strictly inside Apple 1.4.1 and Google Play health policies: guidance not diagnosis, 123 emergency instruction, no guaranteed waits or beds, no superlatives, no competitor brand keywords.

**Final store identity**

| | Arabic (primary) | English |
|---|---|---|
| Apple name | `HAYAI: أقرب مستشفى أو دكتور` (27/30) | `HAYAI: Find Hospital & Doctor` (29/30) |
| Apple subtitle | `طوارئ، عناية مركزة، وقت انتظار` (30/30) | `Emergency, ICU & wait times` (27/30) |
| Google title | `HAYAI: أقرب مستشفى أو دكتور` (27/30) | `HAYAI: Find Hospital & Doctor` (29/30) |
| Google short desc. | `اعرف تروح فين وهتستنى قد إيه: طوارئ، عناية مركزة، المستشفى والدكتور المناسب` (75/80) | `Know where to go next: ER, ICU, the right hospital or doctor, and the wait time` (79/80) |

---

## Assumptions (made without asking; confirm or correct)

1. **Launch date:** Wed 2026-11-18, 8 weeks from today. Wednesday gives 2 support days before the Fri-Sat Egyptian weekend. Adjustable.
2. **Brand spelling:** "HAYAI" stays in Latin script in both the Arabic and English listings. If you adopt an Arabic-script brand spelling, add it to both Apple keyword fields and the Play descriptions.
3. **Availability:** Egypt only at v1.0 (both stores). iPhone only (no iPad-optimised build).
4. **Price:** Free with no in-app purchases at v1.0.
5. **Accounts:** HAYAI publishes through **Organization** developer accounts (Apple 5.1.1(ix); avoids Play's 14-day closed-test rule for new personal accounts).
6. **Apple localizations:** the EG storefront indexes both **Arabic** and **English (U.S.)** metadata, so there are 2 keyword fields of 100 characters each. Verify this in App Store Connect (`02-metadata/action-metadata.md` section B).
7. **Features:** all 17 features are described. Any feature not live in the v1.0 build **must be removed from the descriptions** (feature-truth matrix, due Tue 2026-09-29).
8. **Availability and waiting-time data** come from partner providers, carry a "last updated" timestamp, and are labelled as estimates.
9. **Booking** is a handoff where the provider supports it. HAYAI isn't positioned as a booking marketplace.
10. **No licensed in-app doctor consultations** at v1.0, so the copy never says "consult a doctor in-app".
11. **No ambulance dispatch.** "Medical transportation options" come through partners. **123** is Egypt's ambulance number and is shown on every urgent result.
12. **Blood:** HAYAI helps find blood banks and donation guidance only, never buying or selling.
13. **Pharmacy:** HAYAI routes users to licensed pharmacies. It does not sell or dispense.
14. **Privacy:** no advertising SDKs, health data is never sold or used for ads, and in-app account deletion exists. The store copy's privacy sentence depends on this.
15. **Audience:** 18+ account holders who manage profiles for children and parents.
16. **Numerals:** Western digits (123, 25 min) in Arabic screenshots, for emergency-number consistency.
17. **Estimates:** baseline page-to-install CVR of 25% and about 150 page views/day per store in month 1 (used only for A/B sample sizing; replace with actuals on Wed 2026-11-25).
18. **Secondary iOS category:** Health & Fitness, which adds browse exposure for the wellness module at no cost.

---

## Quick Start
1. Read this plan and `FINAL-REPORT.md` (10 min).
2. Do the 5 **Quick Wins** below this week.
3. Follow phases 01 to 05 in order and tick the boxes.
4. Each phase folder has an `action-*.md` file with detailed steps and success criteria.

## Quick Wins (complete by Tue 2026-09-29)
- [ ] Open an **Apple Search Ads** account (EG) and pull real popularity for the top 20 keywords (replaces the estimates) by **Thu 09-24**
- [ ] Confirm **Organization** developer accounts on both stores by **Sun 09-27**. If Play is a personal account, start the 14-day closed test now.
- [ ] Brief **legal counsel** (PDPL 151/2020, SaMD question, blood and pharmacy framing) and the **medical reviewer** by **Sun 09-27**
- [ ] Build the **feature-truth matrix** (17 features: live / partner-dependent / later) by **Tue 09-29**
- [ ] Reserve the app name **"HAYAI: أقرب مستشفى أو دكتور"** by creating the App Store Connect record and Play Console app by **Tue 09-29**

---

## Phase 1: Research (Wed 09-23 to Tue 09-29, 2026; about 6 h)
**See:** `01-research/action-research.md`

### Tasks
- [ ] Review `01-research/keyword-list.md` (top 10 AR + EN, tiers, reserve list, negative list)
- [ ] Validate popularity in Apple Search Ads; test spelling variants (مستشفي, عنايه مركزه, اسعاف/إسعاف, Arabizi)
- [ ] Re-run the iTunes queries that failed because of API rate limiting (listed in keyword-list section 6)
- [ ] Review `01-research/competitor-gaps.md`: 3 main gaps, classification, keyword gap matrix
- [ ] Walk through Vezeeta, Altibbi + Sina, CliniDo and Andalusia with a caregiver scenario
- [ ] Add 7 competitors to the weekly watchlist

**Dependencies:** none | **Next:** Phase 2

---

## Phase 2: Metadata Implementation (Wed 09-30 to Tue 10-20; about 6 h copy + 24 h design + 3 h review)
**See:** `02-metadata/action-metadata.md`

### Tasks
- [ ] Native Egyptian Arabic copy review (Wed 09-30), medical sign-off (Thu 10-01), legal sign-off (Sun 10-04)
- [ ] Metadata freeze v1.0 RC, with the character validation re-run (Mon 10-05)
- [ ] Paste `apple-metadata.md` into App Store Connect (AR primary + EN), category Medical / Health & Fitness
- [ ] Paste `google-metadata.md` into Play Console (AR default + en-US), category Medical
- [ ] Complete App Privacy (Apple), plus Data safety and the **Health apps declaration** (Play)
- [ ] Designer builds 8 AR (RTL) + 8 EN screenshots per `visual-assets-spec.md` (kickoff Wed 10-07, final Tue 10-20)

**Dependencies:** Phase 1 and the feature-truth matrix | **Next:** Phase 3

---

## Phase 3: Testing (pre-launch Mon 10-12 to Sun 10-18; post-launch from Wed 11-25)
**See:** `03-testing/ab-test-setup.md`, `03-testing/action-testing.md`

### Tasks
- [ ] Pre-launch preference tests with 25-30 Egyptian caregivers: screenshot 1 message, icon, search-term elicitation (Mon 10-12 to Thu 10-15)
- [ ] Post-launch baseline recorded (Wed 11-25)
- [ ] **Play G1:** short-description angle test (AR) Wed 11-25, decided Sun 12-20
- [ ] **Apple A1:** frame-1 availability-first PPO test Wed 12-02, decided Sun 12-27
- [ ] **Play G2** screenshot order (Sun 12-20) and **Apple A2** icon (Mon 2027-01-04)
- [ ] 2 Apple custom product pages (Emergency/ICU, Family) live by Mon 12-14

**Sample size:** 1,726 page views per variant (25% baseline, 15% MDE, 95% confidence, 80% power; `ab_test_planner.py`), about 23 days per test at estimated traffic.
**Dependencies:** Phase 2 assets; the live app for store tests | **Next:** Phase 4

---

## Phase 4: Launch Execution (Wed 10-21 to Wed 11-18)
**See:** `04-launch/prelaunch-checklist.md` (52 items), `04-launch/submission-guide.md`, `04-launch/timeline.md`, `04-launch/action-launch.md`

### Tasks
- [ ] TestFlight + Play closed test, and Play **pre-registration** opens (Wed 10-21)
- [ ] Medical review of 50+ beta guidance sessions, with zero missed red-flag escalations (Sun 10-25)
- [ ] **Submit both stores on Wed 10-28** (Apple: manual release + review notes + demo video; Play: managed publishing, 20% staged rollout)
- [ ] Rejection buffer (Wed 11-04 to Tue 11-10)
- [ ] Go/No-Go (Wed 11-11 and Tue 11-17), with all 52 checklist items done (Sun 11-15)
- [ ] **Launch Wed 11-18 at 09:00 Cairo time.** Play rollout to 50% on Sun 11-22 and 100% on Tue 11-24.

**Dependencies:** Phase 2 complete; legal and medical sign-offs | **Next:** Phase 5

---

## Phase 5: Ongoing Optimization (Continuous, from Thu 11-19)
**See:** `05-optimization/ongoing-tasks.md`, `05-optimization/action-optimization.md`, `05-optimization/review-responses.md`

### Daily (20 min)
- [ ] Reply to all 1-3 star reviews within 24 h using the AR/EN templates. Safety complaints go to the medical lead the same day.
- [ ] Crash-free at 99.5% or more; Play Vitals below bad-behaviour thresholds
- [ ] Spot-check the freshness of availability data

### Weekly (1.5 h, Sundays)
- [ ] Keyword ranks (top 30 AR + EN), CVR by source and locale, review themes, competitor scan

### Monthly (3 h, first Sunday)
- [ ] ASO health score, iOS keyword swap (3-5 terms), promo text refresh, A/B decisions, seasonal prep (Ramadan 2027 update submitted Sun 2027-01-31)

---

## Success Metrics (targets are estimates; re-baseline after week 1)
- [ ] Both apps live and searchable by "HAYAI" in Egypt by Thu 2026-11-19
- [ ] 30 days (Wed 12-16): rating of 4.3 or more, 50+ ratings per store, 10+ keywords in the top 50
- [ ] 90 days (Tue 2027-02-16): rating of 4.5 or more, 25+ keywords in the top 50, 5+ non-brand AR keywords in the top 10 (long-tail: سرير عناية مركزة, أقرب طوارئ, بنك الدم, تمريض منزلي, تأمين طبي)
- [ ] Top 5 keywords (مستشفى, طوارئ, عناية مركزة, اسعاف, تأمين طبي) ranking in the top 50
- [ ] Product page CVR up 15% on the week-1 baseline through A/B wins
- [ ] 100% of 1-3 star reviews answered within 24 h

---

## Priority Matrix

| | High impact | Medium impact |
|---|---|---|
| **High priority** | Organization accounts; feature-truth matrix; the 123 emergency flow; availability timestamps; AR name/subtitle; screenshots 1-4 | Health apps declaration; Data safety; review-response workflow |
| **Medium priority** | Apple Search Ads validation; custom product pages; Play pre-registration | Feature graphic test; English A/B follow-ups |
| **Defer (post-90 days)** | App preview video; Saudi/UAE expansion research | iPad screenshots |

---

## Top Compliance Risks (full detail in `FINAL-REPORT.md` and `04-launch/submission-guide.md`)

1. **Diagnosis or medical-device framing** (Apple 1.4.1, Play health policy, possible Egyptian SaMD regulation). Mitigation: "guidance, not diagnosis" everywhere, methodology in the review notes, a legal SaMD opinion.
2. **Availability and wait-time claims becoming misleading** if data is stale. Mitigation: timestamps, "estimated", hiding stale data, never saying "guaranteed" or "bed reserved".
3. **Emergency harm**: a missed red flag or delayed 123 call. Mitigation: hard-coded red-flag escalation, medical validation of 50+ cases, 123 at the top of every urgent result.
4. **Health-data privacy** (Apple 5.1.3, Play User Data / Data safety, Egypt PDPL 151/2020). Mitigation: explicit consent, no ad SDKs, deletion flows, and legal-checked copy.
5. **Metadata policy**: competitor brand keywords, superlatives, and features listed but not live. Mitigation: negative keyword list and feature-truth matrix.
6. **Regulated adjacent services** (blood trading, medicine sales, ambulance dispatch). Mitigation: routing-only framing.

---

## Resource Requirements
- **Initial effort:** research 6 h + metadata 6 h + design 24 h + testing setup 6 h + launch prep 30 h + legal/medical review 6-10 h, about **80 h total**
- **Ongoing:** 20 min/day, 1.5 h/week, 3 h/month
- **People:** PM/ASO lead (owner), designer (Weeks 3-4), 1-2 engineers (deletion, 123 flow, alternate icons, analytics), medical reviewer (Weeks 1-2, 5 and ongoing safety reviews), legal counsel (Weeks 1-2), a native Egyptian Arabic copywriter (Week 2)

---

## Support Resources
- Research: `01-research/` (keyword-list.md, competitor-gaps.md, action-research.md)
- Metadata: `02-metadata/` (apple-metadata.md, google-metadata.md, visual-assets-spec.md, action-metadata.md)
- Testing: `03-testing/` (ab-test-setup.md, action-testing.md)
- Launch: `04-launch/` (prelaunch-checklist.md, submission-guide.md, timeline.md, action-launch.md)
- Optimization: `05-optimization/` (review-responses.md, ongoing-tasks.md, action-optimization.md)
- Full report: `FINAL-REPORT.md`

---

## Data Sources and Confidence
- **Fetched 2026-09-23:** iTunes Search/Lookup API (country=eg), Google Play listing and search pages (gl=eg, hl=ar/en). Competitor ratings, installs, categories, update dates and search results are real.
- **Estimated:** keyword popularity (the iTunes API has **no search volume**), baseline CVR and traffic, KPI targets.
- **Limitation:** the iTunes API rate-limited this session (HTTP 403), so some keyword queries are covered by Play data only. They're listed for re-run in Week 1.
- **Confidence:** High on positioning and gaps (consistent across both stores). Medium on keyword priority order until Apple Search Ads data is in. Medium on compliance, pending Egyptian legal review.

## Agent Quality Self-Assessment
- Completeness: 5/5. All 5 phase folders, 16 deliverables, master plan and final report.
- Actionability: 5/5. Every task has a date, an owner context and success criteria.
- Data quality: 4/5. Real competitor and search data, but keyword volume is estimated and some iTunes queries were rate-limited (flagged).
- User readiness: 4/5. Copy is paste-ready. It depends on the legal/medical sign-offs and feature-truth matrix, which only HAYAI can complete.
