# A/B Testing Action Checklist: HAYAI

**Phase:** 03-testing
**Duration:** Pre-launch Mon 2026-10-12 to Sun 2026-10-18, then post-launch Wed 2026-11-25 to Sun 2027-01-31
**Priority:** Medium before launch, High after launch
**Generated:** 2026-09-23
**Estimated effort:** 6 h pre-launch setup + about 1 h/week monitoring

---

## Pre-Launch (Qualitative)

- [ ] **Recruit 25-30 Egyptian caregivers**, 60% or more of whom have arranged care for a parent or child in the last 12 months. Deadline Sun 2026-10-11.
  - **Success criteria:** A participant list with city, age band and caregiver status.
- [ ] **Run P1: screenshot-1 message test** (3 options, `ab-test-setup.md` section 2), Mon 2026-10-12 to Thu 2026-10-15.
  - **Success criteria:** Recall and preference scores recorded, winner chosen.
- [ ] **Run P2: icon preference test**, Mon 2026-10-12 to Thu 2026-10-15.
  - **Success criteria:** Winner plus 2 alternates handed to the designer by Thu 2026-10-15 (end of day).
- [ ] **Run P3: search-term elicitation** ("what would you type to find this?"), in the same sessions.
  - **Success criteria:** 20+ literal search phrases added to `01-research/keyword-list.md`, section "Elicited terms".
- [ ] **Document the results** by Sun 2026-10-18.

## Engineering Prerequisites

- [ ] Add 2 alternate app icons to the iOS binary (needed for PPO icon test A2) by Sun 2026-12-13.
- [ ] Make sure analytics can split installs by source (App Store Connect Sources, Play acquisition reports) and track **Day-7 retention** by listing variant (Play reports "retained installers" natively).

## Post-Launch: Baseline

- [ ] **Wed 2026-11-25: record the baseline** from the first 7 days: product page views, CVR, installs, per store and per locale.
  - **Success criteria:** The baseline row is filled in the test log. If traffic is under 100 views/day, extend baseline collection to Wed 2026-12-02 and push every test date back 1 week.
- [ ] **Recompute the sample size** with the real baseline:
  `python3 -c "import sys; sys.path.insert(0,'.claude/skills/app-store-optimization'); from ab_test_planner import ABTestPlanner as P; print(P().calculate_sample_size(<real_cvr>, 0.15)['sample_size_per_variant'])"`

## Post-Launch: Google Play

- [ ] **G1 short-description test (AR)**: configure and start on Wed 2026-11-25 (steps in `ab-test-setup.md` section 3).
- [ ] Check G1 every Sunday (Nov 29, Dec 6, Dec 13) without making decisions. Only watch for broken variants or complaint spikes.
- [ ] **Decide G1** on Sun 2026-12-20. Apply the winner or keep the control, and log it.
- [ ] **G2 screenshot-order test**: start Sun 2026-12-20, decide Sun 2027-01-10.
- [ ] **G3 feature graphic test**: start Mon 2027-01-11, decide about Sun 2027-01-31.

## Post-Launch: Apple

- [ ] **A1 frame-1 treatment**: submit for review Mon 2026-11-30, start Wed 2026-12-02.
- [ ] **Decide A1** on Sun 2026-12-27.
- [ ] **A2 icon test**: start Mon 2027-01-04. Needs the alternate icons in the live binary.
- [ ] **Custom product pages** (Emergency/ICU and Family caregiver) live by Mon 2026-12-14.

## Validation

- [ ] Every test has a written hypothesis, one variable, a start/end date, and a sample size calculation.
- [ ] No variant contains non-compliant claims (see the guardrails in `ab-test-setup.md`).
- [ ] Winners are applied within 3 days of a decision, and learnings are copied into `05-optimization/ongoing-tasks.md`.
