# HAYAI - Competitor Intelligence and Gap Analysis (Egypt)

**Generated:** 2026-09-23
**Data sources (fetched 2026-09-23):**
- **iTunes Search / Lookup API, `country=eg`:** listing names, sellers, genres, rating averages and counts, versions, release dates, localizations and descriptions. **The iTunes API gives no search volume and no keyword rankings.**
- **Google Play web listings (`gl=eg`, `hl=en` and `hl=ar`):** titles, short descriptions, category, rating, rating count, install bands, last-updated dates, description openings.
- **Google Play search results (`gl=eg`, `hl=ar`)** for 16 queries: which apps appear for each term.
- Note: the iTunes API heavily rate-limited this session (repeated HTTP 403s). Some queries were retried with backoff and a few never completed (see `keyword-list.md`, "Data coverage").
- **Estimated / inferred** items are labelled *(estimate)*. Everything else was observed in the fetched data.

---

## 1. Competitor Landscape (Fetched Data)

### 1.1 Core competitors named in the brief

| App | Class | iOS (EG): rating / #ratings / genre / AR loc. | Google Play (EG): rating / #ratings / installs / category | Store positioning (their words) | Last update |
|---|---|---|---|---|---|
| **Vezeeta - Doctors & Pharmacy** (فيزيتا - دكتور وصيدلية) | Discovery/booking + pharmacy (ecosystem) | 4.53 / 39,473 / Medical + H&F / Yes | 4.70 / 131,122 / **5M+** / Medical | "Book a doctor in a clinic, hospital or for a home visit, and order medicine" / "احجز كشف دكتور في عيادة، مستشفى أو زيارة منزلية" / "20,000+ verified doctors" / "Shamel" savings plan (up to 80%) | iOS 2026-08-23, Play 2026-09-20 |
| **Altibbi - الطبي** | Telehealth + AI assistant | 4.52 / 1,255 / Medical / Yes | 4.38 / 30,991 / **1M+** / Medical | "Ask a doctor now. Voice or text, 24/7." Uses a **"#1 Arabic health app"** claim. | 2026-09-20 / 2026-09-16 |
| **Sina** (by Altibbi) | **AI health assistant** | 4.44 / 78 / Medical / Yes (released 2025-06-03) | n/a (not found in Play search) | "AI-powered health companion… understand health topics… reliable medical information" | 2026-06-01 |
| **Shezlong** | Condition-specific (mental health) | 4.47 / 514 / Medical / Yes | 4.58 / 1,537 / 100K+ / Medical | "The first online psychotherapy platform in Egypt and the MENA region" | 2026-09-08 / 2026-09-07 |
| **Chefaa - شفاء** | Allied-health / pharmacy | 3.70 / 8,490 / Medical / **No Arabic localization on iOS** | 3.85 / 17,107 / 1M+ / Medical | "Online pharmacy delivery app to order medicine and cosmetics in Egypt and KSA" | 2026-09-18 / 2026-09-16 |
| **Yodawy** (يُداوي) | Pharmacy + insurance-linked meds | 4.18 / 4,734 / Medical / Yes | **3.12** / 18,491 / 1M+ / Medical | "Healthcare Simplified" / "الصيدلية بين إيديك". Insurance-card prescription flow. | iOS 2025-02-26 / Play **2025-02-25 (stale about 19 months)** |
| **Okadoc** | Discovery/booking (Gulf-focused) | 2.0 / **2** / Medical / No | n/a rating / 50K+ / Health & Fitness | "Access the real-time availabilities of tens of thousands of healthcare professionals" | 2025-12-22 / 2025-12-19 |

### 1.2 Egyptian provider ecosystems (hospital-group apps)

| App | Class | Google Play (EG) | Notes |
|---|---|---|---|
| **Andalusia** (Andalusia Group) | Provider ecosystem | 3.83 / 3,193 / 500K+ / Medical | "Book Appointment and Follow health" for **own hospitals only** |
| **Andalusia Health** | Provider ecosystem | 3.12 / 337 / 50K+ / Health & Fitness | Second app. Fragmented presence. |
| **Cleopatra Hospitals Group (CHG)** | Provider ecosystem | **2.85** / 597 / 50K+ / Medical | **Last updated 2021-10-20**, effectively abandoned |
| **CliniDo - إحجز أشطر دكتور** | Discovery/booking | 3.73 / 311 / 100K+ / Medical | Superlative in the title ("book the smartest doctor") |

### 1.3 Emergency, blood, home care, insurance (fragmented long tail)

| App | Class | Google Play (EG) | Observation |
|---|---|---|---|
| **طوارئ مصر** (Emergency Egypt) | Emergency numbers directory | 4.46 / 64 / **1K+** / Communication | Static phone-number list; last update 2024-12-15 |
| **Ambulance Egyptian** | Emergency (education) | 0+ installs | Inactive |
| **بنك الدم الإلكتروني مصر** | Blood donation registry | 4.33 / 7 / 1K+ / H&F | Last updated 2022-04-11 |
| **7keema** | Home nursing | 4.05 / 284 / 10K+ / Medical | "Egypt's 1st on-demand home nursing" (superlative claim) |
| **تمريضك** (Tamreedak) | Home nursing | 4.62 / 42 / 1K+ / Lifestyle | Small |
| **التأمين الشامل** (Universal Health Insurance) | Government insurance | 3.22 / 41 / 10K+ / Medical | Last updated 2024-01-03 |
| **Unicare Egypt** | Insurer / TPA app | **2.59** / 356 / 50K+ / Medical | Poorly rated |
| **Elezaby pharmacy**, **Misr Pharmacies** | Pharmacy chains | 4.12 / 14,680 / 1M+ and 4.68 / 3,796 / 100K+ | Retail pharmacy |
| **Aziza - عزيزة** | Allied health (period/pregnancy) | 4.61 / 5,280 / 100K+ / H&F | "Suitable for Egyptian women and girls" |
| **Ada** | AI health assistant (global) | 4.55 / 340,566 / 10M+ / Medical | Global symptom assessment. Not Egypt-specific; appears for "vezeeta" and "okadoc" searches on Play EG. |

### 1.4 Classification Summary

| Class | Players | What they own | What they don't do |
|---|---|---|---|
| Discovery/booking | Vezeeta, CliniDo, Okadoc, Yshfina | Doctor directory, clinic booking, reviews | Urgency guidance, hospital/ER/ICU capacity, "which specialty?" |
| Navigation | **Nobody (in Egypt)** | none | **HAYAI's open lane** |
| Condition-specific | Shezlong (mental health), Aziza (women's health) | Deep single-condition journeys | Everything else |
| Provider ecosystems | Andalusia, Cleopatra (CHG), Saudi German Health (SGH, Cairo + KSA) | Their own hospitals' appointments and records | Cross-provider comparison; availability elsewhere |
| AI health assistants | Altibbi + Sina, Ada | Q&A, "ask a doctor", symptom information | Real-world routing: *where* to go, capacity, wait, insurance |
| Allied-health / pharmacy | Chefaa, Yodawy, Elezaby, Misr Pharmacies, 7keema, Tamreedak | Medicine delivery, home nursing | Upstream decision ("what do I need?") |
| Emergency / blood (utility) | طوارئ مصر, blood-bank apps | Static numbers and donor lists | Live routing, ICU capacity, freshness |

---

## 2. Store-Search Evidence (What Users Actually See)

| Query (EG storefront) | Store | Observed results (fetched 2026-09-23) | Implication |
|---|---|---|---|
| hospital | iOS | **15/15 results are games or kids' apps** (Operate Now: Hospital, Pepi City, Happy Clinic…) | English head term is intent-polluted. Pair it with "find/near/er/icu". |
| مستشفى | iOS | Vezeeta is the only Egypt-focused health platform. The rest are games plus single-group **Gulf hospital apps** (Saudi German Health, which also runs hospitals in Cairo; Mouwasat; Dr Sulaiman Al Habib; SMC; Fakeeh). | **No cross-provider hospital-navigation app ranks for "مستشفى"**. High-value gap. |
| مستشفى | Play (ar) | Top 12 are all **hospital games** | Same gap on Android. |
| طوارئ | Play (ar) | Emergency-dispatch **games**, plus طوارئ مصر (1K+ installs, a static number list) | **Emergency intent is essentially unserved** by real products. |
| بنك الدم | Play (ar) | Small or abandoned blood apps (Algeria, Libya, Sudan, Kuwait, an Egypt registry updated 2022) | Weak incumbents. Achievable ranking. |
| تمريض منزلي | Play (ar) | 7keema, Tamreedak, plus games | Small incumbents |
| تأمين طبي | Play (ar) | Insurer/TPA apps (Unicare, UHIA, Saudi CCHI), poorly rated | Nobody offers *coverage guidance for patients*. |
| حجز دكتور | Play (ar) | Vezeeta #1, then CliniDo, Altibbi, many small booking apps | **Crowded and Vezeeta-dominated.** Keep it secondary (as positioned). |
| صيدلية | Play (ar) | Elezaby, Chefaa, Al Dawaa, Misr Pharmacies… | Crowded retail. Secondary for HAYAI. |
| ambulance egypt | Play | 1 inactive app, the rest are ambulance-driving games | Unserved intent |
| دكتور | iOS | Vezeeta #1, then **14 of 15 are doctor/hospital games** | Only one real incumbent. HAYAI can reach page 1 with relevance plus ratings. |
| طوارئ | iOS | **Zero health apps.** Truecaller, games, family-tree apps. | **Completely unclaimed on iOS.** HAYAI's subtitle term. |
| اسعاف | iOS | Ambulance-driving games plus IFRC First Aid (0 ratings) | Unclaimed |
| عناية مركزة | iOS | No consumer care-navigation app (tiny ICU calculators, a Saudi clinic, and **beauty-care shops, since عناية alone means "care/cosmetics"**) | Unclaimed. Always use the full phrase "عناية مركزة", never "عناية" alone. |
| بنك الدم | iOS | Libyan and Saudi blood-donor apps, mostly 0-39 ratings | Weak, non-Egyptian incumbents |
| تمريض منزلي | iOS | Tiny apps (0-18 ratings), plus تمريضك | Weak |
| تأمين طبي | iOS | **Saudi insurers** (Tawuniya, Bupa, BCare, Al Rajhi Takaful), plus Yodawy | No Egyptian patient-side coverage guidance |
| حجز كشف | iOS | Vezeeta #1, the rest have 0-4 ratings | Vezeeta-owned. Keep it secondary. |
| صيدلية | iOS | Seif, Elezaby, Misr Pharmacies, Chefaa, Al-Dawaa, Nahdi, Vezeeta | Crowded retail. Keep it secondary. |
| doctor | iOS | Vezeeta, then **14 of 15 are games** | Same as دكتور |
| emergency | iOS | **9 of 15 are emergency/911 games**, plus medical-training simulators | No patient emergency-routing app |
| ambulance | iOS | **15 of 15 are games or entertainment** | Unclaimed |
| icu | iOS | Only **clinician tools** (Learn ICU, ABG Expert, Pocket ICU), all with 0-28 ratings | No patient or family ICU-navigation app |
| أعراض | iOS | Returned "عروض" (deals) shopping apps, **zero health apps** | Apple's Arabic matching is fuzzy or normalised. Symptom-intent in Arabic is unclaimed, but relevance is noisy, so validate with Apple Search Ads. |

---

## 3. The 3 Biggest Competitive Gaps

### Gap 1: Time-to-care and verified availability (waiting time, ER and ICU capacity)
- **Evidence:** No Egyptian competitor's listing mentions waiting time, ER capacity or ICU availability. On iOS (EG), **"طوارئ" returns zero health apps**, and "عناية مركزة" returns no consumer care app. Vezeeta sells *appointment slots* for doctors. Okadoc claims "real-time availabilities" of **professionals** (not hospitals) and has 2 ratings in EG. Search results for طوارئ and مستشفى are games, Saudi hospital apps or a static phone list.
- **HAYAI move:** Own "وقت انتظار" / "wait times", "عناية مركزة" / "ICU" and "طوارئ" / "emergency" in the name and subtitle (done in `02-metadata`). Make screenshot 3 or 4 the availability frame.
- **Risk to manage:** the claim is only as good as the data. Timestamps and "estimated" wording are mandatory.

### Gap 2: The upstream decision ("I don't know which doctor, specialty or hospital I need")
- **Evidence:** Booking apps assume the user already knows the specialty ("احجز كشف دكتور…"). AI assistants (Altibbi/Sina, Ada) answer questions but **don't route to real providers with capacity**. Provider apps (Andalusia, CHG) only show their own hospitals, and CHG hasn't been updated since 2021.
- **HAYAI move:** Position as the step *before* booking: Understand, then Find, then Know, then Act, then Continue. Copy: "مش عارف تروح لأنهي دكتور؟" / "Not sure which doctor to see?"

### Gap 3: Family-caregiver journeys across fragmented services (insurance, blood, home care, hospitalization)
- **Evidence:** Insurance apps are insurer-side and poorly rated (Unicare 2.59, UHIA 3.22). Blood apps are abandoned (the Egypt registry was last updated 2022). Home nursing is small (7keema 10K+). Nobody links these into one caregiver journey ("my father is being admitted: what's covered, where's blood, who nurses him after discharge?").
- **HAYAI move:** The family-profile screenshot (frame 7) plus the "After the visit" frame (8). Long-tail keywords: بنك الدم, تمريض منزلي, تأمين طبي, دخول مستشفى.

### Additional gaps (secondary)
- **Localization quality:** Chefaa's iOS listing has **no Arabic localization**, and Okadoc has none either. HAYAI leading in Egyptian Arabic is a real differentiator.
- **Stale competitors:** Yodawy (Play last updated Feb 2025, rated 3.12), CHG (2021), طوارئ مصر (2024). Users complain, which creates switching opportunity.
- **Trust tone:** Several competitors use superlatives ("#1", "first", "أشطر"). HAYAI's compliant, calm tone ("guidance, not diagnosis") can itself signal trust.

---

## 4. Positioning Map

```
                    Knows WHAT they need  <---------------->  Doesn't know what they need
                              |                                        |
 Transactional   Vezeeta, CliniDo, Okadoc (booking)          (empty: HAYAI "Act" layer:
 (book/buy)      Chefaa, Yodawy, Elezaby (pharmacy)           route + availability + wait)
                 7keema (nursing)
                              |                                        |
 Informational   Andalusia / CHG (own hospitals)             Altibbi + Sina, Ada
 (learn/ask)     Aziza (period), Shezlong (therapy)           (Q&A, no real-world routing)
```
HAYAI sits in the top-right quadrant: **for people who don't yet know what they need, and it takes them all the way to a real, available place.**

---

## 5. Keyword Gap Matrix (Who Targets What in Title / Short Description)

| Keyword theme | Vezeeta | Altibbi / Sina | Chefaa / Yodawy | Hospital-group apps | Emergency / blood apps | **HAYAI** |
|---|---|---|---|---|---|---|
| دكتور / doctor | Title | Description | Description | Description | none | Name (secondary) |
| حجز / كشف / book | Short description (lead) | none | none | Description | none | Keywords only (secondary) |
| صيدلية / pharmacy / دوا | Title | none | Title (lead) | none | none | Keywords + description |
| مستشفى / hospital | Description | none | none | Brand only | none | **Name (lead)** |
| طوارئ / emergency / ER | none | none | none | none | Title (static app) | **Subtitle + short description** |
| عناية مركزة / ICU | none | none | none | none | none | **Subtitle + short description** |
| وقت انتظار / wait time | none | none | none | none | none | **Subtitle + short description** |
| تأمين طبي / insurance | "Shamel" plan (description) | none | Yodawy description | none | Insurer apps | Keywords + description |
| بنك الدم / blood | none | none | none | none | Small apps | Keywords + description |
| تمريض منزلي / home nursing | "home visit" | none | none | none | 7keema | Keywords + description |
| AI / أعراض / symptoms | none | Sina (AI) | none | none | none | Keywords (not lead: avoid the "AI chatbot" image and diagnosis connotations) |

---

## 6. Brand-Name Keyword Policy (Flag)

Adding competitor brand names (فيزيتا, Vezeeta, الطبي, Altibbi, شفاء, Chefaa, يداوي, Yodawy, شيزلونج, Okadoc) to the iOS keyword field or Play description would violate **Apple Guideline 2.3.7** and Google Play's **Metadata policy** (misleading references to other apps), and could trigger trademark complaints. **Recommendation: don't.** If you want to capture competitor-brand traffic, the compliant option is **Apple Search Ads** competitor-brand campaigns (allowed as paid bidding, subject to trademark complaints) or Google App campaigns, measured separately.

---

## 7. Change Log (update weekly)

| Date | App | Change observed | Implication for HAYAI |
|---|---|---|---|
| 2026-09-23 | Baseline | Snapshot above | none |
