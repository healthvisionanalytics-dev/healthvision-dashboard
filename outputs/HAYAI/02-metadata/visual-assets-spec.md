# HAYAI - Visual Assets Specification (Designer Brief)

**Generated:** 2026-09-23 | **Platforms:** iOS App Store + Google Play | **Storefront:** Egypt
**Design deadline:** Tue 2026-10-20 (see `04-launch/timeline.md`)

---

## 1. Creative Direction

**Positioning to show visually:** HAYAI is a *navigation layer*. Each frame should answer a patient's question ("where do I go? how fast? what next?"). Avoid anything that looks like a doctor directory: no grids of doctor headshots, no star ratings of doctors as the hero, no "Book now" buttons as the focal point.

**Tone:** clear, reassuring, human, practical. Don't make it clinical (no stethoscopes, heartbeat lines or blue-white hospital stock) or corporate, and don't make it look like a generic AI chatbot (no robot icons, sparkles or "AI" as the headline).

**Human element:** show the caregiver's perspective, for example a daughter arranging care for her father or a mother with a child. Use illustrated or real Egyptian people with culturally appropriate, diverse representation (with and without hijab, different ages). No stock images of foreign hospitals.

**Color:** one warm, calm primary color plus one high-contrast accent that's reserved **only** for urgency/emergency states. This keeps the emergency frame distinct and avoids alarming users everywhere else.

**Every frame carries a small footer line** (legibility minimum about 24 px on a 1290-wide canvas):
- AR: `إرشاد مش تشخيص. في الطوارئ اتصل بـ 123`
- EN: `Guidance, not a diagnosis. Emergency? Call 123`

---

## 2. Screenshot Plan (8 frames, patient-outcome captions)

Caption rules: one idea per frame, AR caption up to about 32 characters on the main line, EN caption up to about 40. Write the caption as an outcome for the patient, not a feature name. Frames 1-3 matter most: they're the only ones visible in search results (iOS shows 3 portrait screenshots; Play shows 2-3 depending on the device).

| # | Purpose | Arabic caption (main / support line) | English caption (main / support line) | Screen to show | Compliance note |
|---|---|---|---|---|---|
| 1 | Hero: core promise (Understand) | **قول إيه اللي حاصل… واعرف تعمل إيه** / لنفسك أو لحد من عيلتك | **Say what's happening. Know what to do next.** / For you or someone you care for | Free-text input in Egyptian Arabic ("بابا عنده دوخة وضغطه عالي") leading to a "Your next step" card | Show a *next step*, not a diagnosis label |
| 2 | Urgency guidance | **اعرف الموضوع مستعجل قد إيه** / طوارئ؟ كشف قريب؟ ولا متابعة في البيت؟ | **Know how urgent it is** / ER now, a doctor soon, or care at home | Urgency card with three levels; the ER level shows a 123 call button | Wording: "may need", "we suggest". Never "you have X". |
| 3 | Availability and wait time (key differentiator) | **شوف فين فيه مكان… وهتستنى قد إيه** / أماكن متاحة ووقت انتظار متوقع | **See where care is available, and the expected wait** / Verified by providers, updated often | Map/list of 3 hospitals with "Available" tags and "about 25 min" estimates, each with a "last updated" timestamp | Must say "expected/estimated" and show a timestamp. No "guaranteed". |
| 4 | Emergency and ICU routing | **طوارئ أو عناية مركزة؟ اعرف تروح فين** / مستشفيات بتعلن عن أماكن متاحة | **ER or ICU? Know where to go** / Hospitals that report open capacity | ICU routing screen: hospitals reporting critical-care capacity, a "Call before you go" button, and a 123 banner | Don't imply a reserved bed. Use "reports capacity". |
| 5 | Specialty and doctor matching (secondary) | **مش عارف تروح لأنهي دكتور؟** / نساعدك تختار التخصص الصح | **Not sure which doctor to see?** / Find the right specialty first | Specialty result ("Neurology") leading to 2 matched doctors | Booking can appear as a small secondary button only |
| 6 | Insurance and coverage | **اعرف تأمينك بيغطي إيه قبل ما تروح** / وإيه المطلوب منك | **Know what your insurance may cover** / Before you go, not after | Coverage guidance card for an insurer, with a "what to bring" list | Say "may cover"; final coverage is up to the insurer |
| 7 | Family and records (Continue) | **رتّب رعاية العيلة كلها من مكان واحد** / ملفات صحية لبابا وماما والولاد | **Care for your whole family in one place** / Health profiles for parents and kids | Family profile switcher (Mom, Dad, child) with meds and records | Use fictional data only. No real patient data. |
| 8 | Beyond the visit: blood, home care, pharmacy, wellness | **بعد الكشف: دوا، تمريض منزلي، ومتابعة** / وكمان بنوك الدم وصحة المرأة والأطفال | **After the visit: meds, home nursing, follow-up** / Plus blood banks, women's and kids' health | Grid of 6 service tiles: pharmacy, home nursing, blood, transport, pregnancy, physio | Blood: "find blood banks / donation". Never "buy blood". |

**Optional frame 9 (Play only, if space):** a trust frame. AR: "بياناتك الصحية خاصة ومحمية". EN: "Your health data stays private". Use it only if legal confirms the privacy claims.

---

## 3. RTL Requirements (Arabic set)

- [ ] **Gallery order.** In RTL storefront locales, the gallery reads right-to-left, so the first screenshot is the right-most and the one users see first. Upload in logical order 1 to 8. Don't reverse the upload order, but check the rendering in App Store Connect's preview and in Play's preview.
- [ ] **Panoramic/connected designs.** If frames connect visually across edges, build the Arabic panorama so it flows right-to-left. The simplest option is to avoid connected panoramas and make each frame standalone.
- [ ] **Text alignment.** Right-aligned text, Arabic typeface with proper shaping. Recommended faces: IBM Plex Sans Arabic, Cairo, Tajawal or Noto Kufi Arabic. Line height 1.4 or more, because Arabic ascenders and descenders need room.
- [ ] **Mirrored UI.** The in-device UI must be the real Arabic RTL build: back arrows point right, lists and progress flow right-to-left. Don't show the English UI inside Arabic frames.
- [ ] **Numerals.** Pick one numeral system and use it consistently across the app UI, screenshots and store text. Recommendation: Western digits (123, 25 min) because emergency number 123 is universally written that way in Egypt, and Arabic words for units (دقيقة). Document the decision.
- [ ] **Latin brand in RTL text.** "HAYAI" inside Arabic sentences needs bidi isolation, or punctuation will jump (for example "قول لـ HAYAI"). Check each caption in the final export.
- [ ] **Icons with direction** (arrows, chevrons, "next") are mirrored. Icons without direction (clock, phone, heart) are not.

## 4. English Set (LTR)

Same 8 frames, same order, English UI build. Use the same photography and illustration so users switching languages see the same product.

---

## 5. Technical Specs

### Apple App Store

| Asset | Spec | Required |
|---|---|---|
| App icon | 1024 x 1024 PNG, no alpha, no rounded corners (Apple masks it) | Yes |
| iPhone screenshots 6.9" | 1320 x 2868 or 1290 x 2796 portrait (PNG/JPG, RGB) | Yes (primary set; smaller sizes auto-scale) |
| iPhone screenshots 6.5" | 1284 x 2778 or 1242 x 2688 | Only if 6.9" is not provided |
| iPad 13" | 2064 x 2752 or 2048 x 2732 | Only if the app supports iPad |
| App preview video | 15-30 s, 886 x 1920 (portrait), up to 3 per localization | Optional; recommended after launch |
| Count | 8 per localization (max 10) | |

### Google Play

| Asset | Spec | Required |
|---|---|---|
| App icon | 512 x 512 PNG, 32-bit, max 1 MB (Play applies the mask) | Yes |
| Feature graphic | 1024 x 500 JPG or 24-bit PNG, no alpha. Keep key text out of the outer 15% (it gets cropped in some placements). | Yes |
| Phone screenshots | 1080 x 1920 (9:16), 2-8 per language. Use 8. | Yes (min 2; 4+ at 1080 px or wider for promotion eligibility) |
| 7" / 10" tablet | 1200 x 1920 / 1600 x 2560 | If the app supports tablets |
| Promo video | YouTube URL, public or unlisted, ads off, 30-60 s | Optional |

### Feature Graphic Copy
- AR: **HAYAI**, then `تعرف تروح فين… وهتستنى قد إيه`
- EN: **HAYAI**, then `Know where to go, and how long the wait is`
- Visual: a caregiver with a phone, and a simple "route" line from a question mark to a hospital pin. No text smaller than 48 px.

---

## 6. App Icon Brief

- A single simple mark that's legible at 29 px. Don't put "HAYAI" in the icon as small text.
- Suggested concepts to test (see `03-testing/ab-test-setup.md`): (A) a path/route mark forming an "H", (B) a location pin combined with a heart outline, (C) a speech bubble with a forward arrow ("tell us, then go").
- Avoid a red cross or red crescent. Both are protected emblems under the Geneva Conventions and Egyptian law, so commercial use is legally restricted and is a known cause of store and trademark complaints. Also avoid ambulance imagery, which may make HAYAI look like an official emergency service.

---

## 7. App Preview / Promo Video Script (30 s, post-launch)

| Time | Visual | AR voice-over / on-screen | EN on-screen |
|---|---|---|---|
| 0-4 s | A daughter at night, her father unwell on the sofa | "بابا تعبان… أروح فين؟" | "Dad's not well. Where do we go?" |
| 4-10 s | She types in Egyptian Arabic, and a next-step card appears | "قول لـ HAYAI إيه اللي حاصل" | "Tell HAYAI what's happening" |
| 10-18 s | Urgency, then 3 hospitals with estimated waits | "اعرف تروح فين… وهتستنى قد إيه" | "Know where to go, and the expected wait" |
| 18-25 s | Insurance card, family profile | "وتأمينك بيغطي إيه" | "And what your insurance may cover" |
| 25-30 s | Logo plus the disclaimer strip | "HAYAI… خطوتك الجاية" + "إرشاد مش تشخيص. في الطوارئ 123" | "HAYAI. Your next step." + disclaimer |

---

## 8. Designer Acceptance Checklist

- [ ] 8 AR + 8 EN iPhone screenshots at 1320 x 2868 (or 1290 x 2796)
- [ ] 8 AR + 8 EN Play screenshots at 1080 x 1920
- [ ] 2 feature graphics (AR, EN) at 1024 x 500
- [ ] Icon at 1024 (Apple) and 512 (Play), plus 2 alternates for testing
- [ ] Disclaimer footer on all 16+ frames
- [ ] All data shown is fictional. No real doctor names or photos without written consent. Hospital names only with written partner consent.
- [ ] Every screen shown exists in the submitted build (Apple 2.3.3 / Play misleading-metadata policy)
- [ ] RTL checks in section 3 pass
