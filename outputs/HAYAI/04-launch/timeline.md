# HAYAI - Launch Timeline (Egypt, iOS + Google Play)

**Generated:** Wed 2026-09-23
**Target public launch:** **Wed 2026-11-18** (8 weeks from today). **ADJUSTABLE:** the launch date is TBD. To move it, shift every date below by the same number of days. The only fixed constraints are the review buffers (at least 14 days between first store submission and launch) and the A/B testing windows, which start 7 days after launch.
**Egypt working week:** Sunday to Thursday (weekend is Friday and Saturday). Avoid launches, submissions and releases on Thursday afternoon or Friday.
**Known holiday inside the window:** Armed Forces Day, Tue 2026-10-06. The government sometimes moves it to a Thursday, so check the official decree. No other national holidays fall between Sep 23 and Nov 18. Ramadan 2027 is expected to start around 2027-02-08 (estimate). It's a seasonal opportunity planned in `05-optimization/ongoing-tasks.md`.

**Why a Wednesday launch:** mid-week gives 2 full working days of support coverage before the Fri-Sat weekend, and review teams and partners are reachable.

---

## Week-by-Week Plan

### Week 1: Wed Sep 23 to Tue Sep 29, 2026 (Research validation and compliance kick-off)
- [ ] Wed Sep 23: ASO audit delivered (this package)
- [ ] Thu Sep 24: Open an Apple Search Ads account (EG) and use its keyword popularity data (via a draft campaign) to score the top 40 AR/EN keywords
- [ ] Sun Sep 27: Confirm the legal entity, the Apple **Organization** developer account and the Google Play **Organization** account (D-U-N-S number). If you only have a *personal* Play account created after Nov 2023, it needs **12+ testers for 14 continuous days** of closed testing before production. That adds about 3 weeks, so start it this week.
- [ ] Sun Sep 27: Brief the medical reviewer and legal counsel (PDPL 151/2020, SaMD question, blood-service framing)
- [ ] Tue Sep 29: Finalise the feature-truth matrix: which of the 17 features are live at v1.0

### Week 2: Wed Sep 30 to Tue Oct 6 (Metadata finalisation)
- [ ] Wed Sep 30: Native Egyptian Arabic copy review of all store text
- [ ] Thu Oct 1: Medical reviewer sign-off on the disclaimers, urgency wording and emergency instruction
- [ ] Sun Oct 4: Legal sign-off on the privacy statements and data-safety answers
- [ ] Mon Oct 5: Re-run the character validation. Metadata frozen as **v1.0 RC**.
- [ ] Tue Oct 6: Public holiday (Armed Forces Day). No deliverables.

### Week 3: Wed Oct 7 to Tue Oct 13 (Visual design and pre-launch testing)
- [ ] Wed Oct 7: Designer kickoff with `02-metadata/visual-assets-spec.md`
- [ ] Sun Oct 11: Recruit 25-30 caregivers for the preference tests
- [ ] Mon Oct 12: Draft frames 1-3 (AR + EN) and 3 icon concepts. Start preference tests P1-P3.

### Week 4: Wed Oct 14 to Tue Oct 20 (Asset production and store setup)
- [ ] Thu Oct 15: Preference tests close
- [ ] Thu Oct 15 (end of day): Winners handed to the designer
- [ ] Sun Oct 18: Full screenshot set review
- [ ] Tue Oct 20: **Final assets exported.** App Store Connect and Play Console listings fully populated (text + graphics + privacy + Data safety + Health apps declaration + content rating).

### Week 5: Wed Oct 21 to Tue Oct 27 (Beta and pre-registration)
- [ ] Wed Oct 21: Release-candidate build to TestFlight (external group, which needs Beta App Review) and Play **closed testing** track
- [ ] Wed Oct 21: **Google Play pre-registration** opens (requires an app in a testing track that has passed review). Set a pre-registration reward only if one is real and compliant.
- [ ] Sun Oct 25: Beta feedback triage. Fix blockers, especially wrong urgency outputs and availability data freshness.
- [ ] Tue Oct 27: Start collecting 5-10 beta testers willing to leave honest reviews after launch. Never incentivise ratings.

### Week 6: Wed Oct 28 to Tue Nov 3 (Store submission)
- [ ] Wed Oct 28: **Submit iOS v1.0 for App Review** with **Manual release** selected and the review notes from `submission-guide.md`
- [ ] Wed Oct 28: **Submit Android v1.0 to Production** with **Managed publishing ON** (approved but not published until you click Publish)
- [ ] Thu Oct 29 to Tue Nov 3: Respond to any review questions within 24 hours. Medical apps often get follow-up questions about 1.4.1 and 5.1.1.

### Week 7: Wed Nov 4 to Tue Nov 10 (Buffer for rejections and resubmission)
- [ ] Wed Nov 4: Target date for both approvals. If rejected, fix and resubmit by Sun Nov 8.
- [ ] Sun Nov 8: Launch comms drafted (AR + EN): website, social, partner hospitals, press note
- [ ] Tue Nov 10: Support team trained on the review-response templates (`05-optimization/review-responses.md`) and the escalation path for emergency-related complaints

### Week 8: Wed Nov 11 to Tue Nov 17 (Launch readiness)
- [ ] Wed Nov 11: **Go/No-Go #1.** Both builds approved? Provider availability data live for launch-area partners? 123 call flow tested on real devices?
- [ ] Sun Nov 15: Final prelaunch checklist sweep (`prelaunch-checklist.md`, all items)
- [ ] Mon Nov 16: Monitoring set up: crash reporting, review alerts, keyword tracking (baseline rank = "not ranked")
- [ ] Tue Nov 17: **Go/No-Go #2 (final).** Freeze.

### LAUNCH: Wed Nov 18, 2026
- [ ] 09:00 Cairo time: iOS **Release this version** (manual release). Apple's phased release only applies to later updates, so v1.0 goes to everyone at once; turn phased release on from v1.0.1.
- [ ] 09:00 Cairo time: Android: **Publish** managed changes. Staged rollout at 20%, then 50% on Sun Nov 22, then 100% on Tue Nov 24 if crash-free users stay at 99.5% or more.
- [ ] 10:00: Pre-registered users on Play are notified automatically
- [ ] 10:00: Launch comms go out
- [ ] Every 2 h on launch day: check reviews, crashes and support inbox

---

## Post-Launch (First 90 Days)

| Date | Milestone |
|---|---|
| Thu Nov 19 to Tue Nov 24 | Daily review responses (under 24 h), crash triage, and a check that the listing shows correctly in AR/EN on both stores |
| **Wed Nov 25** | Week-1 baseline recorded. **Play test G1** (short description) starts. |
| Mon Nov 30 | Submit Apple PPO treatment A1 for review |
| **Wed Dec 2** | **Apple PPO A1** (frame 1) starts. First keyword ranking report. |
| Sun Dec 13 | Alternate icons shipped in the v1.0.x binary |
| Mon Dec 14 | Custom product pages (Emergency/ICU, Family) live |
| Wed Dec 16 | **30-day review:** keyword rankings, CVR, rating, and review themes. Keyword field swap #1 ships with the next app version. |
| Sun Dec 20 | G1 decision. G2 (screenshot order) starts. |
| Sun Dec 27 | A1 decision |
| Mon Jan 4, 2027 | A2 icon test starts |
| Sun Jan 10, 2027 | G2 decision |
| Sun Jan 17, 2027 | **60-day review.** Plan the Ramadan listing update. |
| Sun Jan 31, 2027 | Ramadan promotional text and seasonal screenshots submitted (fasting with chronic conditions, night-time pharmacy and ER access) |
| **Tue Feb 16, 2027** | **90-day review:** full ASO health re-score. Decide on Saudi Arabia/UAE expansion research. |

---

## Dependencies and Critical Path

1. The **developer account type** (organization) gates everything. Confirm it in Week 1.
2. The **feature-truth matrix** (Week 1) gates the final copy (Week 2), which gates the screenshots (Weeks 3-4).
3. The **Play closed-test requirement**, if you're on a personal account, adds about 3 weeks. It's the biggest schedule risk.
4. **Apple review of a medical app** may take longer or have several rounds. That's why Week 7 is buffer.
5. **Provider availability data** (wait times, ICU capacity) must be live and time-stamped before launch. Without it, the lead positioning becomes a misleading claim, so launch with that module hidden and change the copy.
