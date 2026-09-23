# HAYAI: ASO Full Audit, Final Report

**Date:** Wed 2026-09-23 | **Market:** Egypt (EG storefront) | **Platforms:** iOS App Store + Google Play | **Status:** Pre-launch, target Wed 2026-11-18 (adjustable)
**Package:** `outputs/HAYAI/` (start with `00-MASTER-ACTION-PLAN.md`)

---

## 1. Executive Summary

Egyptian patients and caregivers have plenty of apps that **book** (Vezeeta: 5M+ installs, 4.70 on Play), **deliver medicine** (Chefaa, Yodawy, Elezaby) or **answer questions** (Altibbi and its new AI assistant Sina; Ada). No app helps them with the moment before any of that: *"I don't know which doctor or hospital, whether it's urgent, whether there's a bed, or how long we'll wait."*

Store search data fetched today shows this gap directly. On the EG storefront:
- **"طوارئ" (emergency) on iOS returns zero health apps.** The results are Truecaller, games and family-tree apps.
- **"عناية مركزة" (ICU) returns no consumer care-navigation app.** "عناية" alone even matches beauty shops.
- **"مستشفى" / "hospital"** returns mostly games (15/15 for "hospital" on iOS; 12/12 for مستشفى on Play) plus single-group Gulf hospital apps.
- **"دكتور" on iOS:** Vezeeta, then 14 games.

**Recommendation:** Launch HAYAI as the **care-navigation layer**. Put **hospital finding, emergency, ICU and waiting time** in the highest-weight metadata fields, keep booking and pharmacy as secondary keywords, write natively in **Egyptian Arabic**, and stay strictly inside **Apple 1.4.1 / Google Play health policies**.

---

## 2. Final Metadata (all character counts validated)

| Field | Arabic (primary) | Count | English | Count |
|---|---|---|---|---|
| Apple name (30) | HAYAI: أقرب مستشفى أو دكتور | 27 | HAYAI: Find Hospital & Doctor | 29 |
| Apple subtitle (30) | طوارئ، عناية مركزة، وقت انتظار | 30 | Emergency, ICU & wait times | 27 |
| Apple keywords (100) | طبيب,اسعاف,تأمين,طبي,صيدلية,بنك,الدم,تمريض,منزلي,كشف,اعراض,تخصص,عيادة,حجز,رعاية,سرير,حامل,اطفال | 95 (173 bytes; a 95-byte fallback is provided) | er,ambulance,clinic,specialist,symptoms,insurance,pharmacy,blood,bank,nurse,home,care,near,egypt | 96 |
| Apple promo (170) | see apple-metadata.md | 139 | see apple-metadata.md | 162 |
| Apple description (4000) | Egyptian Arabic, emergency block first | 2121 | English | 2874 |
| Google title (30) | HAYAI: أقرب مستشفى أو دكتور | 27 | HAYAI: Find Hospital & Doctor | 29 |
| Google short (80) | اعرف تروح فين وهتستنى قد إيه: طوارئ، عناية مركزة، المستشفى والدكتور المناسب | 75 | Know where to go next: ER, ICU, the right hospital or doctor, and the wait time | 79 |
| Google full (4000) | with the "إمتى الناس بتستخدم HAYAI؟" section | 2488 | with the "When families use HAYAI" section | 3326 |

**Category:** Medical (primary on both stores). Health & Fitness is the iOS secondary, for wellness browse traffic. All 7 core competitors fetched are in Medical.

**Design choices worth knowing:**
- "أو" is a separate word in the Arabic name, so "مستشفى" and "دكتور" are indexed as clean tokens. An attached "و" would produce "ودكتور".
- The Arabic keyword field uses unhamzated spellings (اسعاف, اعراض, اطفال), which is how Egyptians type.
- The two Apple keyword fields don't repeat each other or the name and subtitle. Together they cover about 30 unique tokens across AR and EN (assuming EG indexes both locales; verify this).

---

## 3. Top 10 Keywords (AR + EN)

| # | Arabic | English | Placement |
|---|---|---|---|
| 1 | مستشفى / أقرب مستشفى | hospital / find hospital | Name / title |
| 2 | طوارئ | emergency / ER | Subtitle / short description |
| 3 | عناية مركزة / سرير عناية مركزة | ICU | Subtitle / short description + "سرير" keyword |
| 4 | وقت انتظار | wait times | Subtitle / short description |
| 5 | دكتور / طبيب | doctor | Name + keywords |
| 6 | اسعاف | ambulance | Keywords |
| 7 | تأمين طبي | medical insurance | Keywords + description |
| 8 | بنك الدم | blood bank | Keywords + description |
| 9 | تمريض منزلي | home nurse / home care | Keywords + description |
| 10 | تخصص / اعراض | specialist / symptoms | Keywords |

Secondary by strategy: كشف, حجز, صيدلية, pharmacy.
**Popularity is estimated.** The iTunes API gives no search volume. Validate with Apple Search Ads in Week 1 (`01-research/action-research.md`).

---

## 4. Key Findings from Research

### Competitor classification

| Class | Players (Play EG installs / rating) |
|---|---|
| Discovery/booking | Vezeeta (5M+, 4.70), CliniDo (100K+, 3.73), Okadoc (50K+; only 2 iOS ratings in EG) |
| Navigation | **None.** This is HAYAI's lane. |
| Condition-specific | Shezlong (100K+, 4.58), Aziza (100K+, 4.61) |
| Provider ecosystems | Andalusia (500K+, 3.83), Cleopatra CHG (50K+, **2.85, not updated since 2021**), Saudi German Health |
| AI health assistants | Altibbi (1M+, 4.38) + **Sina** (AI, iOS since 2025-06), Ada (10M+, global) |
| Allied-health / pharmacy | Chefaa (1M+, 3.85; **no Arabic iOS localization**), Yodawy (1M+, **3.12, Play not updated since Feb 2025**), Elezaby (1M+), 7keema (10K+) |
| Emergency / blood utilities | طوارئ مصر (1K+, static numbers), Egypt blood registry (1K+, last updated 2022) |

### The 3 biggest competitive gaps
1. **Time-to-care and verified availability.** No competitor mentions waiting time, ER capacity or ICU availability, and emergency and ICU searches are unclaimed on both stores.
2. **The upstream decision ("which doctor, specialty or hospital?").** Booking apps assume you already know. AI assistants answer questions but don't route to real providers with capacity. Hospital-group apps only show their own hospitals.
3. **Fragmented caregiver journeys.** Insurance apps are insurer-side and poorly rated (2.6-3.2). Blood apps are abandoned or non-Egyptian, and home nursing is small. Nobody connects admission, coverage, blood and post-discharge care for the family member arranging it.

### Watch-outs
- **Altibbi's Sina** is the closest threat: an Arabic AI health companion from a 1M+ brand. If it adds provider routing, the gap narrows. Check it weekly.
- **Vezeeta's "Shamel"** savings plan touches insurance and coverage. HAYAI's insurance guidance must be clearly patient-side and independent.

---

## 5. Optimization Recommendations

1. **Lead the visuals with outcomes.** 8 frames, AR (RTL) and EN. Frames 1-4 cover next step, urgency, availability + wait, and ER/ICU. Doctor matching comes 5th and booking isn't shown as the hero. Every frame has a disclaimer footer (`02-metadata/visual-assets-spec.md`).
2. **Pre-launch qualitative tests** (Oct 12-15) with 25-30 caregivers decide the frame 1 message and the icon.
3. **Post-launch A/B:** Play short-description angle (emergency-first vs caregiver-first) from Nov 25, and Apple PPO availability-first frame 1 from Dec 2. Each needs about 1,726 views per variant (about 23 days at estimated traffic).
4. **Custom product pages** for Emergency/ICU and Family-caregiver intents by Dec 14.
5. **Monthly iOS keyword swaps** from the reserve list (دكتور نسا, مستشفي spelling, female doctor, labs/scans, Arabizi if ASA shows impressions).
6. **Review operations** with Arabic + English templates, a 24 h SLA and same-day safety escalation (`05-optimization/review-responses.md`).
7. **Seasonal updates:** winter ER crowding (Dec to Feb), and Ramadan 2027 (promo text and event submitted Jan 31, 2027).

---

## 6. Compliance Risks (Ranked)

| # | Risk | Where it could bite | Mitigation built into this package |
|---|---|---|---|
| 1 | **Diagnosis / medical-device framing** | Apple 1.4.1; Play Health content policy; possible Egyptian SaMD regulation (Egyptian Drug Authority) | "Guidance, not a diagnosis" in all copy and frames; methodology and physician review in the App Review notes; **legal SaMD opinion required** |
| 2 | **Misleading availability / wait / ICU claims** | Apple 2.3.1; Play misleading-claims policy; 1-star reviews | Always "estimated", "reports capacity" and "confirm before you go"; timestamps; stale data hidden; never "guaranteed" or "bed reserved"; A/B guardrails |
| 3 | **Emergency harm** | Users; regulators; Apple 1.4.1 | 123 shown above the feature list and on every urgent result; red-flag rules validated on 50+ cases; safety-review SLA |
| 4 | **Health-data privacy** | Apple 5.1.3 and 5.1.1(v); Play Data safety / User Data; Egypt PDPL 151/2020 | Explicit consent; no ad SDKs; account deletion (in-app + web); privacy copy only if legally true |
| 5 | **Individual developer account** | Apple 5.1.1(ix); Play organization expectations | Organization accounts (Week 1 quick win) |
| 6 | **Metadata policy** | Apple 2.3.7; Play Metadata policy | No competitor brand names (flagged, not used); no "#1/best/fastest/free"; features listed must be live (feature-truth matrix) |
| 7 | **Regulated adjacent services** | Blood trading; medicine sale/dispensing (EDA); ambulance dispatch | Routing-only framing: "find blood banks", "pharmacy support", "medical transportation options" |

**Flagged keyword and claim risks, avoided in the copy:** تشخيص/diagnosis, استشارة طبية/consult a doctor (unless licensed consults exist), علاج/treatment, روشتة/prescription, شراء دم/buy blood, أفضل/best, #1, أسرع/fastest, مضمون/guaranteed, competitor brands (فيزيتا, الطبي, شفاء, يداوي, Shezlong, Okadoc). Note that some competitors use superlatives ("#1 Arabic health app", "first", "أشطر دكتور"). **Don't copy them.**

---

## 7. Expected Impact (Estimates, Low Confidence Until Week-1 Data)

| Metric | 30 days | 90 days | Basis |
|---|---|---|---|
| Non-brand AR keywords in top 10 | 1-3 | 5+ | Weak incumbents for طوارئ / عناية مركزة / بنك الدم / تمريض منزلي / تأمين طبي on both stores (fetched) |
| Keywords in top 50 | 10+ | 25+ | Estimate |
| Rating | 4.3+ | 4.5+ | Depends on data freshness and support SLA |
| Product page CVR | Baseline | +15% vs baseline | A/B program (sample-sized) |

Competing head-on for "دكتور" / "حجز كشف" against Vezeeta (131K Play ratings) isn't realistic in 90 days. The plan wins the unclaimed high-intent terms first.

---

## 8. Data Sources and Limitations

- **iTunes Search/Lookup API (country=eg), fetched 2026-09-23:** competitor ratings, genres, localizations, versions, descriptions and search results for about 20 queries. **It gives no search-volume data.** The API rate-limited heavily (HTTP 403), and queries that didn't complete are listed in `01-research/keyword-list.md` section 6 for a Week-1 re-run.
- **Google Play (gl=eg), fetched 2026-09-23:** listing titles, short descriptions (AR + EN), categories, ratings, installs, update dates, and search results for 16 queries.
- **Estimated:** keyword popularity (1-5), baseline CVR (25%), traffic (150 views/day), KPI targets, and the Ramadan 2027 dates.
- **Not legal advice.** Regulatory statements (PDPL, EDA/SaMD, blood regulation) must be confirmed by Egyptian counsel.

---

## 9. Next Steps

**This week (by Tue 2026-09-29):** Apple Search Ads popularity pull; organization accounts; legal and medical briefings; feature-truth matrix; reserve the app records.
**Weeks 2-4 (to Tue 2026-10-20):** copy review and sign-offs, metadata freeze on Mon 10-05, screenshots, store setup.
**Weeks 5-8 (to Wed 2026-11-18):** beta, pre-registration, submission on Wed 10-28, Go/No-Go, launch.
**Post-launch:** A/B program from Nov 25, the 30/60/90-day reviews (Dec 16, Jan 17, Feb 16), and the Ramadan update on Jan 31, 2027.

---

## 10. Files Delivered

```
outputs/HAYAI/
├── 00-MASTER-ACTION-PLAN.md
├── FINAL-REPORT.md
├── 01-research/    keyword-list.md, competitor-gaps.md, action-research.md
├── 02-metadata/    apple-metadata.md, google-metadata.md, visual-assets-spec.md, action-metadata.md
├── 03-testing/     ab-test-setup.md, action-testing.md
├── 04-launch/      prelaunch-checklist.md, submission-guide.md, timeline.md, action-launch.md
└── 05-optimization/ review-responses.md, ongoing-tasks.md, action-optimization.md
```
