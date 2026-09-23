# HAYAI - A/B Testing Setup (Step-by-Step)

**Generated:** 2026-09-23 | **Platforms:** App Store Product Page Optimization (PPO), Google Play Store Listing Experiments
**Primary locale tested:** Arabic (Egypt). English is tested only once Arabic winners are applied.

---

## 0. Testing Strategy in One Paragraph

Store A/B tools need live traffic, so HAYAI tests in two stages. **Pre-launch (Oct 12 to Oct 20, 2026):** qualitative preference tests with 25-30 Egyptian caregivers decide the *starting* screenshot 1 and icon. **Post-launch (from Nov 25, 2026):** statistically powered store experiments, one variable at a time, Arabic listing first. The central hypothesis behind every test: **Egyptian caregivers convert on time-to-care and certainty ("where, how fast"), not on doctor choice.**

## 1. Baseline and Sample Size (Estimated, Not Measured)

| Parameter | Value | Source |
|---|---|---|
| Baseline product-page conversion (view to install), EG, Medical | **25% (estimate)** | Assumption. No HAYAI data yet. Replace with the real week-1 baseline from App Store Connect / Play Console on Wed 2026-11-25. |
| Minimum detectable effect | 15% relative (25% to 28.75%) | Chosen to be detectable with launch-level traffic |
| Confidence / power | 95% / 80% | Standard |
| Sample needed | **1,726 page views per variant, 3,452 total** (2-variant test) | Computed with `.claude/skills/app-store-optimization/ab_test_planner.py`, `calculate_sample_size(0.25, 0.15)` |
| If MDE = 20% | 985 per variant, 1,970 total | Same script |
| Traffic assumption | about 150 product-page views/day per store in the first month (estimate) | Replace with actuals |
| Resulting duration | **about 23 days** for a 50/50 test at 150 views/day. Never run less than 7 days (weekday/weekend cycle; the Egyptian weekend is Fri-Sat). | |

**Rule:** don't end a test early because a variant is "winning" in week 1. Wait for both the sample size and 7+ days.

---

## 2. Pre-Launch Preference Tests (Qualitative)

**When:** Mon 2026-10-12 to Sun 2026-10-18 | **Who:** 25-30 people in Egypt, at least 60% of them adults who have arranged care for a parent or child in the last 12 months. Mix Cairo/Giza with Alexandria and one Delta or Upper Egypt city. Ages 25-60.
**Tool:** Lyssna / UsabilityHub or Maze (5-second test and preference test), or in-person with printed phone mockups.

| Test | Options | Question asked | Decision rule |
|---|---|---|---|
| P1: Screenshot 1 message | A "قول إيه اللي حاصل… واعرف تعمل إيه" (understand-first) / B "شوف فين فيه مكان… وهتستنى قد إيه" (availability-first) / C "طوارئ أو عناية مركزة؟ اعرف تروح فين" (emergency-first) | "In 5 seconds: what does this app do for you?" then "Which would you download for your father?" | Choose the option with the highest correct-recall *and* preference. If A and B tie, launch with B (strongest need = time-to-care) and test A post-launch. |
| P2: Icon | Route "H" / pin plus heart / speech bubble with arrow | "Which looks like it would help you find care fast?" plus trust rating (1-5) | Highest trust score, with a tiebreak on 29 px legibility |
| P3: Name comprehension | "HAYAI: أقرب مستشفى أو دكتور" | "What would you search to find this?" | Collect the literal search terms people use and add new ones to `01-research/keyword-list.md` |

**Success criteria:** Results documented by Sun 2026-10-18. Winners go into the final exports due Tue 2026-10-20.

---

## 3. Google Play Store Listing Experiments (Post-Launch)

Play Console: **Grow users, then Store presence, then Store listing experiments, then Create experiment.** Choose "Default graphics" or the Arabic (ar) localized listing.

### Test G1: Short Description Angle (Arabic)
- **Start:** Wed 2026-11-25 | **Minimum end:** Thu 2026-12-17 (about 23 days) | **Review:** Sun 2026-12-20
- **Hypothesis:** An emergency/ICU-first short description beats the balanced control on first-time installers by 15% or more, because urgent searches ("طوارئ", "عناية مركزة") have the highest intent and no competitor owns them.
- **Variants** (character counts validated):

| Variant | Arabic short description | Count |
|---|---|---|
| Control (A) | اعرف تروح فين وهتستنى قد إيه: طوارئ، عناية مركزة، المستشفى والدكتور المناسب | 75/80 |
| B, emergency-first | طوارئ أو عناية مركزة؟ اعرف أقرب مستشفى فيها مكان ووقت الانتظار المتوقع | 70/80 |
| C, caregiver-first | ليك أو لبابا وماما وولادك: اعرف تروح لأنهي دكتور ومستشفى وهتستنى قد إيه | 71/80 |

- **Setup steps:**
  1. Experiment name: `G1_short_desc_angle_ar`
  2. Store listing: Main (ar)
  3. Target metric: **Retained first-time installers** (not raw installs, which protects against curiosity installs)
  4. Audience: 50% to experiment (control 50%, B 25%, C 25%). Three arms make it take longer; if traffic is under 150/day, drop C and run A vs B.
  5. Attributes: Short description only
  6. Confidence level: 90% (Play default) or higher; minimum detectable effect as Play suggests
  7. Paste variant text, save, then start.
- **Decision:** apply the winner if Play marks it as "better" with the confidence range fully above 0. If the result is inconclusive, keep the control and log the learning.
- **English follow-up (Jan 2027):** B_en "ER or ICU? See nearby hospitals reporting open capacity and the expected wait" (77/80). C_en "For you, your parents or kids: know which doctor or hospital, and the wait time" (79/80).

### Test G2: Screenshot Order
- **Start:** Sun 2026-12-20 (after G1 decision) | **Minimum end:** Sun 2027-01-10
- **Hypothesis:** Putting the availability/wait-time frame (#3) first raises conversion over the understand-first order.
- **Variant B order:** 3, 4, 1, 2, 5, 6, 7, 8. Control is the launch order.
- Target metric: retained first-time installers.

### Test G3: Feature Graphic (lower priority)
- **Start:** Mon 2027-01-11. Caregiver photo versus route-illustration graphic.

---

## 4. Apple Product Page Optimization (Post-Launch)

App Store Connect: **App, then Product Page Optimization, then Create Test.** Up to 3 treatments, up to 90 days, per localization. Treatments that change screenshots need App Review, so submit them 2-3 days ahead. Note: PPO can test **icon, screenshots and app previews only**. The name, subtitle and description can't be A/B tested on iOS; change them via a version update and measure before/after.

### Test A1: Screenshot 1 Message (Arabic localization)
- **Submit treatment for review:** Mon 2026-11-30 | **Start:** Wed 2026-12-02 | **Minimum end:** Thu 2026-12-24 | **Review:** Sun 2026-12-27
- **Hypothesis:** Availability-first frame 1 ("شوف فين فيه مكان… وهتستنى قد إيه") beats the control by 15% or more relative CVR.
- **Setup:**
  1. Test name: `A1_frame1_availability_ar`
  2. Traffic proportion: 50% (control 50 / treatment 50)
  3. Localization: Arabic only
  4. Treatment: upload the full 8-frame Arabic set with the reordered or new frame 1
  5. Submit for review, and start the test once it's approved
- **Decision:** App Store Connect shows "Performing better" at 90% confidence. Apply the winner via "Apply treatment". If there's no winner after 90 days, keep the control.

### Test A2: Icon
- **Start:** Mon 2027-01-04 (after A1). Alternate icons must be **included in the app binary** (as alternate app icon assets) in the version submitted before the test.
- **Engineering task:** add 2 alternate icons to the v1.0.x build by Sun 2026-12-13.
- **Hypothesis:** The icon with the highest pre-launch trust score keeps winning. Otherwise adopt the treatment.

### Custom Product Pages (not an A/B test, but high value)
Build 2 custom product pages with intent-specific screenshots by Mon 2026-12-14:
1. **Emergency/ICU page.** Frames 4, 2, 3 first. Use in ads, SMS and partner links targeting urgent intent. If your App Store Connect account offers keyword assignment for custom product pages, assign: طوارئ, عناية مركزة, اسعاف.
2. **Family caregiver page.** Frames 7, 1, 5 first. Use in social campaigns aimed at adults caring for parents.

Measure each page's CVR against the default page monthly.

---

## 5. Test Log Template

| Test ID | Store | Locale | Variable | Start | End | Sample (A/B) | CVR A | CVR B | Lift | Confidence | Decision | Applied on |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| G1 | Play | ar | Short desc | 2026-11-25 | | | | | | | | |
| A1 | iOS | ar | Frame 1 | 2026-12-02 | | | | | | | | |
| G2 | Play | ar | Screenshot order | 2026-12-18 | | | | | | | | |
| A2 | iOS | ar | Icon | 2027-01-04 | | | | | | | | |

## 6. Guardrails

- Every variant must keep the compliance elements: the disclaimer footer, "expected/estimated" wording and no superlatives. **Never test a claim you couldn't keep permanently.**
- Test one variable at a time per store.
- Don't run a Play test and a major metadata change at the same time. Freeze listing edits during tests.
- Watch the 1-star review rate during tests. If a variant draws "misleading" complaints (for example "it said a bed was available"), stop it immediately.
