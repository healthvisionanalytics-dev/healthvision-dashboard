# Research Phase Action Checklist: HAYAI

**Phase:** 01-research
**Duration:** Wed 2026-09-23 to Tue 2026-09-29 (Week 1), plus the elicited-terms update on Thu 2026-10-15
**Priority:** High
**Generated:** 2026-09-23
**Estimated effort:** about 6 h

---

## Keyword Validation

- [ ] **Get real popularity data from Apple Search Ads** (Thu 2026-09-24)
  - Create a free Apple Search Ads Advanced account, storefront Egypt. Build a draft Search Results campaign (don't launch it) and add the 40 keywords from `keyword-list.md` (Tiers 1-3 and the reserve list).
  - Record ASA popularity (5-100) next to the estimated 1-5 score.
  - **Success criteria:** Popularity recorded for the top 10 AR + top 10 EN keywords.
- [ ] **Test spelling-normalisation variants** (Thu 2026-09-24)
  - Compare ASA popularity for these pairs: مستشفى vs مستشفي, عناية مركزة vs عنايه مركزه, اسعاف vs إسعاف, طوارئ vs طوارىء, plus the Arabizi terms mostashfa / esaaf.
  - **Success criteria:** A decision for each pair: "normalised" (skip it) or "distinct" (a candidate for a keyword-field slot).
- [ ] **Re-run the iTunes queries that failed** (Sun 2026-09-27)
  - The terms are listed in `keyword-list.md` section 6, "Data coverage". Space requests at least 10 s apart to avoid HTTP 403.
  - **Success criteria:** A result snapshot exists for every Tier 1 and Tier 2 term.
- [ ] **Manual search check on a device set to the Egypt region** (Sun 2026-09-27)
  - On an iPhone and an Android phone with an Egyptian store account, search the top 10 AR terms. Screenshot the first 5 results.
  - **Success criteria:** Screenshots saved, and any competitor not in `competitor-gaps.md` added.
- [ ] **Confirm the keyword swap if data disagrees** (Tue 2026-09-29)
  - If ASA shows a reserve term (for example دكتور نسا or مستشفي) above a current keyword-field term by 20 or more popularity points, swap it in `02-metadata/apple-metadata.md` and re-run the character validation.
  - **Success criteria:** The final keyword fields are locked by Mon 2026-10-05 (metadata freeze).

## Competitor Analysis

- [ ] **Install and walk through the top 4 competitors** (Vezeeta, Altibbi + Sina, CliniDo, Andalusia) by Sun 2026-09-27
  - Test a caregiver scenario: "my father has chest tightness and we don't know where to go". Note what each app does, whether it gives an emergency escalation, whether it shows hospital availability, and how many taps it takes.
  - **Success criteria:** A one-page UX comparison. It confirms or refutes Gaps 1-3 in `competitor-gaps.md`.
- [ ] **Read 30+ recent 1-2 star reviews** each for Vezeeta, Yodawy (rated 3.12) and Andalusia (3.83)
  - Tag them: wait/availability, wrong info, booking failures, insurance, support.
  - **Success criteria:** Top 5 complaint themes documented. Feed them into screenshot captions where HAYAI genuinely solves them.
- [ ] **Check whether Altibbi's Sina routes to real providers** (a direct AI-assistant threat)
  - **Success criteria:** A yes/no answer with screenshots, and an updated threat level.

## Audience and Positioning

- [ ] **Confirm the primary persona** with 5 quick interviews during recruitment for the preference tests (Oct 11)
  - Persona: an adult aged 28-50 in Greater Cairo, Alexandria or a Delta city, arranging care for a parent or a young child, who has faced "which doctor / which hospital / is there a bed?" in the last 12 months.
  - **Success criteria:** Persona confirmed or adjusted. Literal phrases people use are recorded.
- [ ] **Capture elicited search terms** from preference test P3 (Oct 12-15) into `keyword-list.md` section 9.

## Category

- [ ] **Confirm Medical (primary) and Health & Fitness (iOS secondary)**
  - Reasoning is in `02-metadata/apple-metadata.md`. All 7 core competitors fetched are in Medical on Play.
  - **Success criteria:** Product owner sign-off.

## Validation

- [ ] Top 10 keywords have real ASA popularity data (not only estimates).
- [ ] Each Tier 1 keyword has a documented placement.
- [ ] No competitor brand name appears anywhere in the metadata.
- [ ] The competitor change-log baseline is dated 2026-09-23.
