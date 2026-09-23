# HAYAI - Pre-Launch Checklist (iOS + Google Play, Egypt)

**Generated:** 2026-09-23 | **Final sweep:** Sun 2026-11-15 | **Go/No-Go:** Wed 2026-11-11 and Tue 2026-11-17 | **Launch:** Wed 2026-11-18 (adjustable)
**Total items:** 52. Items marked **[BLOCKER]** must pass or the launch moves.

---

## A. Accounts and Legal (8)
- [ ] 1. **[BLOCKER]** Apple Developer Program enrolled as an **Organization** (5.1.1(ix)). *Validate:* the seller name on the listing preview is the company.
- [ ] 2. **[BLOCKER]** Google Play Organization developer account verified. If it's a personal account, closed testing of 14 days with 12+ testers is complete. *Validate:* Production access unlocked.
- [ ] 3. **[BLOCKER]** Legal opinion on file: does urgency/triage guidance count as a regulated medical device (SaMD) in Egypt? *Validate:* a signed memo.
- [ ] 4. **[BLOCKER]** PDPL 151/2020 compliance: explicit consent for sensitive health data, data-hosting location decided, licence or permit status confirmed. *Validate:* counsel sign-off.
- [ ] 5. Privacy policy (AR + EN) published at a public URL, covering health data, AI processing, family profiles, retention, deletion and contact. *Validate:* the URL opens without login.
- [ ] 6. Terms of use (AR + EN) include the medical disclaimer and the emergency instruction.
- [ ] 7. Written consent from every hospital, insurer or doctor whose name or logo appears in screenshots or the listing.
- [ ] 8. Trademark search for "HAYAI" in Egypt (EGYPO) and in store search. *Validate:* no conflicting health app named HAYAI.

## B. Product Safety and Truth-in-Listing (10)
- [ ] 9. **[BLOCKER]** Every urgent guidance result shows a one-tap **123** call at the top. Tested on 3 real iOS and 3 real Android devices.
- [ ] 10. **[BLOCKER]** The disclaimer "إرشاد مش تشخيص" / "Guidance, not a diagnosis" appears on onboarding and on every guidance result.
- [ ] 11. **[BLOCKER]** The feature-truth matrix is complete, and every feature named in the store copy is live in the submitted build.
- [ ] 12. **[BLOCKER]** Availability and wait-time data shows a **"last updated" timestamp** and a "confirm with provider" note. Stale data (older than your freshness threshold, for example 2 h for ER/ICU) is hidden or flagged.
- [ ] 13. ICU routing never says "bed reserved" or "guaranteed". It says "reports capacity" / "معلنة عن أماكن".
- [ ] 14. Blood module offers blood banks and donation guidance only, with no buy/sell flows.
- [ ] 15. The medication module routes to licensed pharmacies only.
- [ ] 16. Red-flag symptom rules (chest pain, stroke signs, severe bleeding, breathing difficulty, unconsciousness, pregnancy bleeding, child with high fever plus lethargy) always escalate to 123. Validated by the medical reviewer against at least 50 test cases.
- [ ] 17. AI guidance was tested for Egyptian Arabic, MSA, Arabizi and English inputs. It declines to prescribe drug doses.
- [ ] 18. In-app account deletion (iOS 5.1.1(v)) plus a web deletion URL (Play) deletes family profiles and records.

## C. Apple Metadata (10)
- [ ] 19. AR name `HAYAI: أقرب مستشفى أو دكتور`: 27/30.
- [ ] 20. AR subtitle `طوارئ، عناية مركزة، وقت انتظار`: 30/30.
- [ ] 21. AR keywords: 95/100 characters, no spaces after commas, saved without error (or the fallback, 52 characters / 95 bytes).
- [ ] 22. EN name `HAYAI: Find Hospital & Doctor`: 29/30.
- [ ] 23. EN subtitle `Emergency, ICU & wait times`: 27/30.
- [ ] 24. EN keywords: 96/100.
- [ ] 25. Promo text AR 139/170 and EN 162/170.
- [ ] 26. Descriptions AR 2121/4000 and EN 2874/4000. The emergency paragraph sits above the feature list.
- [ ] 27. No competitor brand names in any field (Vezeeta/فيزيتا, Altibbi/الطبي, Chefaa/شفاء, Yodawy/يداوي, Shezlong, Okadoc).
- [ ] 28. Category Medical (primary) plus Health & Fitness (secondary).

## D. Google Play Metadata (7)
- [ ] 29. AR title 27/30 and EN title 29/30.
- [ ] 30. AR short description 75/80 and EN 79/80.
- [ ] 31. Full descriptions AR 2488/4000 and EN 3326/4000.
- [ ] 32. No emojis, ALL CAPS (except HAYAI), or "best/#1/top/free" in the title or short description.
- [ ] 33. Category Medical, tags set, contact email and website set.
- [ ] 34. **[BLOCKER]** Health apps declaration submitted and accurate.
- [ ] 35. **[BLOCKER]** The Data safety form matches actual SDK behaviour (third-party SDKs audited).

## E. Visual Assets (7)
- [ ] 36. Icon at 1024 (no alpha) for Apple and 512 (32-bit PNG) for Play. No red cross or crescent.
- [ ] 37. 8 AR + 8 EN iPhone screenshots (6.9") uploaded, with the RTL order checked in preview.
- [ ] 38. 8 AR + 8 EN Play screenshots (1080 x 1920) uploaded.
- [ ] 39. Feature graphic in AR and EN (1024 x 500).
- [ ] 40. Every frame carries the disclaimer footer (AR / EN).
- [ ] 41. Only fictional patient data appears in screenshots.
- [ ] 42. The Arabic frames show the real RTL Arabic UI, and the bidi rendering of "HAYAI" is correct.

## F. Technical Readiness (6)
- [ ] 43. Crash-free sessions of 99.5% or more in beta (TestFlight + Play closed test). *Validate:* Crashlytics / Xcode Organizer / Play Vitals.
- [ ] 44. Play Vitals: ANR rate below 0.47% and crash rate below 1.09% (Google's bad-behaviour thresholds).
- [ ] 45. The app works on low-end Android (2 GB RAM, Android 10 or later) and on slow 3G. Many Egyptian users are on budget devices.
- [ ] 46. Location permission is foreground-only, with an Arabic purpose string that explains why ("عشان نلاقيلك أقرب طوارئ").
- [ ] 47. The demo account and OTP bypass work for reviewers.
- [ ] 48. Analytics events are set up: onboarding complete, guidance started, urgency level shown, 123 tapped, provider viewed, "confirm with provider" tapped, booking or contact started.

## G. Launch Operations (4)
- [ ] 49. Review-response workflow is live: the owner has App Store Connect and Play Console reply permissions, and the templates in `05-optimization/review-responses.md` are loaded into the support tool.
- [ ] 50. Escalation path for safety-related reviews ("the app told me to stay home and it was serious"): same-day medical lead review, with a response and incident log inside 24 h.
- [ ] 51. Keyword rank tracking set up for the top 30 AR + EN keywords (AppTweak, AppFollow, Sensor Tower, or a manual weekly search log).
- [ ] 52. Launch comms (AR + EN) scheduled for Wed 2026-11-18 at 10:00 Cairo time, with no "#1/best/fastest" claims in PR either.

---

## Sign-Off

| Role | Name | Date | Signature |
|---|---|---|---|
| Product owner | | | |
| Medical reviewer | | | |
| Legal counsel | | | |
| Engineering lead | | | |
