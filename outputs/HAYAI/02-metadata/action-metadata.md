# Metadata Implementation Action Checklist: HAYAI

**Phase:** 02-metadata
**Duration:** Wed 2026-09-30 to Tue 2026-10-20 (3 weeks: copy 1 week, design 2 weeks, run in parallel with legal review)
**Priority:** High
**Generated:** 2026-09-23
**Estimated effort:** about 6 h PM/ASO + about 24 h design + about 3 h legal/medical review

---

## A. Pre-Implementation Validation (by Tue 2026-10-06)

- [ ] **Product owner approves positioning copy** (`apple-metadata.md`, `google-metadata.md`)
  - Check that the lead message is navigation, availability and emergency, with booking secondary.
  - **Success criteria:** Written approval in the tracker.
- [ ] **Native Egyptian Arabic copy review.** Have a native Egyptian copywriter (not a Gulf or Levant speaker) read every Arabic string aloud.
  - Check that the tone is colloquial but respectful, suits parents aged 50+, and has no MSA stiffness in the short description.
  - **Success criteria:** A signed-off list of edits. Recount characters after any edit (script in section F).
- [ ] **Medical reviewer sign-off.** A licensed Egyptian physician reviews every health claim, urgency wording and emergency instruction.
  - **Success criteria:** Reviewer name and date recorded. This is also useful evidence for App Review under 1.4.1.
- [ ] **Legal / privacy sign-off.** Confirm each sentence in the "YOUR DATA / بياناتك" section is literally true, and confirm alignment with Egypt's Personal Data Protection Law No. 151/2020 (health data is sensitive data).
  - **Success criteria:** Legal approval, or the sentence is removed.
- [ ] **Feature-truth audit.** For each of the 17 features, mark it *live at v1.0*, *partner-dependent* or *post-launch*. Remove any bullet from the v1.0 descriptions whose feature isn't live in the submitted build.
  - **Success criteria:** A feature matrix is attached to the release ticket, and descriptions match the build.
- [ ] **Character counts re-verified** after all edits:
  - Apple AR name 27/30, subtitle 30/30, keywords 95/100 (173 bytes; fallback 52 characters / 95 bytes), promo 139/170
  - Apple EN name 29/30, subtitle 27/30, keywords 96/100, promo 162/170
  - Google AR title 27/30, short 75/80, full 2488/4000
  - Google EN title 29/30, short 79/80, full 3326/4000
  - **Success criteria:** Every field shows PASS.

## B. App Store Connect (by Tue 2026-10-20; build-independent fields can be entered any time)

- [ ] Create the app record. Bundle ID and SKU are set by engineering. **Primary language: Arabic.** Enroll with an **Organization** developer account (Guideline 5.1.1(ix)).
- [ ] Set **Primary category: Medical** and **Secondary: Health & Fitness**.
- [ ] Add localization **Arabic**. Paste the name, subtitle, keywords, promo text, description and What's New from `apple-metadata.md`.
- [ ] Add localization **English (U.S.)** and paste the English blocks.
- [ ] Keyword field check: no spaces after commas, no trailing comma, and it saves without a length error. If the Arabic field errors, paste the byte-safe fallback.
- [ ] **Verify which localizations the EG storefront indexes** (App Store Connect Help, "Localizations by storefront"). If English (U.S.) is not indexed for EG, move the 5 highest-value English terms (er, ambulance, insurance, pharmacy, blood) into whichever indexed locale has spare room, and record the change.
- [ ] Privacy Policy URL, Support URL, Copyright.
- [ ] App Privacy ("nutrition label"): declare Health and Fitness data, Sensitive Info (if collected), Precise Location (if used for "nearest"), Contact Info, and User ID. Declare that data is **not** used for tracking, if that's true.
- [ ] Age rating questionnaire: answer the medical/treatment content questions truthfully.
- [ ] Upload 8 AR + 8 EN screenshots (6.9"), and check the RTL order in the preview.
- [ ] **Success criteria:** The App Store Connect listing preview renders correctly in AR and EN on iPhone.

## C. Google Play Console (by Tue 2026-10-20)

- [ ] Create the app with **Default language: Arabic (ar)**. App or game: App. Free.
- [ ] Main store listing (AR): title, short and full description from `google-metadata.md`.
- [ ] Add translation **English (United States) en-US** manually (not Google's machine translation).
- [ ] Category: **Medical**. Add up to 5 tags. Contact details.
- [ ] Graphics: icon 512, feature graphic AR and EN, 8 screenshots per language.
- [ ] **Health apps declaration** (App content, then Health apps): select the matching health features (medical information and reference, symptom/triage guidance, medical records, period tracking, and any others that apply).
- [ ] **Data safety form**: health info, location, personal info. The encryption-in-transit claim must be true. Provide a data deletion URL.
- [ ] Content rating (IARC questionnaire), target audience (18+ recommended; parents manage children's profiles), ads declaration (No, if true), government app (No).
- [ ] **Success criteria:** Every item on the Dashboard, under "Set up your app", is green.

## D. Visual Assets (design Wed 2026-10-07 to Tue 2026-10-20)

- [ ] Brief the designer with `visual-assets-spec.md` on **Wed 2026-10-07**.
- [ ] First review of frames 1-3 (AR + EN) on **Mon 2026-10-12**. Frames 1-3 decide most conversions.
- [ ] Full set review on **Sun 2026-10-18**.
- [ ] Final exports delivered on **Tue 2026-10-20**.
- [ ] Complete the acceptance checklist in `visual-assets-spec.md`, section 8.
- [ ] **Success criteria:** Assets uploaded to both consoles with no dimension errors.

## E. Cross-Platform Consistency

- [ ] The same brand line appears on both stores: "HAYAI: أقرب مستشفى أو دكتور" / "HAYAI: Find Hospital & Doctor".
- [ ] The emergency instruction (123) appears in both descriptions, on screenshot footers, and inside the app.
- [ ] The disclaimer wording is identical across the app onboarding, the stores and the website.
- [ ] **Success criteria:** A side-by-side screenshot of both listings is stored in the release folder.

## F. Re-Validation Script (run after any copy edit)

```python
# save as count.py; paste strings; run: python3 count.py
fields = {
  "apple_ar_name": ("HAYAI: أقرب مستشفى أو دكتور", 30),
  "apple_ar_subtitle": ("طوارئ، عناية مركزة، وقت انتظار", 30),
  # ...add every field...
}
for k, (v, lim) in fields.items():
    print(k, len(v), "/", lim, "bytes", len(v.encode()), "OK" if len(v) <= lim else "OVER")
```

## Metadata Risk Flags (Do Not Do)

- Do not add competitor names (فيزيتا, Vezeeta, الطبي, Altibbi, شفاء, Chefaa, يداوي, Yodawy) to any field. That breaks Apple 2.3.7 and the Play metadata policy and risks rejection or removal.
- Do not use "تشخيص" / "diagnosis", "استشارة طبيب" / "consult a doctor" (unless licensed doctors actually consult in-app), "أسرع" / "fastest", "الأفضل" / "best", "#1", "مضمون" / "guaranteed", "سرير مضمون" / "guaranteed bed".
- Do not use "شراء دم" / "buy blood". Blood collection and supply are regulated in Egypt and commercial blood trading is prohibited (confirm the exact legal basis with counsel). Frame it as finding blood banks and donation guidance only.
- Do not name hospitals or insurers in screenshots without written permission.
