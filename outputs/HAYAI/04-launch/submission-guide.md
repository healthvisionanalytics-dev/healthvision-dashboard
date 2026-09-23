# HAYAI - Store Submission Guide (iOS + Google Play, Egypt)

**Generated:** 2026-09-23 | **Submission date (both stores):** Wed 2026-10-28 | **Target launch:** Wed 2026-11-18 (adjustable)

> This is not legal advice. Health apps sit in regulated territory, so have Egyptian counsel confirm the regulatory points flagged in section 1 before submission.

---

## 1. Regulatory and Policy Map (Read First)

| Area | Requirement | What HAYAI must do | Owner |
|---|---|---|---|
| **Apple 1.4.1 (Physical Harm: medical apps)** | Medical apps that could give inaccurate data or be used for diagnosing or treating patients get greater scrutiny. They must clearly disclose data and methodology and remind users to check with a doctor. | Keep the in-app and store disclaimers. Explain in the review notes how the urgency guidance works (AI model plus clinical rules, reviewed by named physicians) and what the sources are. Put a "Talk to a doctor / call 123" path on every guidance result. | Product + medical lead |
| **Apple 5.1.1(ix)** | Apps in highly regulated fields (healthcare) should be submitted by a legal entity that provides the services, not an individual. | Enroll as an **Organization** (D-U-N-S). The seller name on the store should be HAYAI's company. | Founder / ops |
| **Apple 5.1.3 (Health and health research)** | Health data may not be used for advertising, data mining or marketing, or shared with third parties for those purposes. HealthKit rules apply if you use it. | No ad SDKs that receive health data. If you use HealthKit, you need a HealthKit purpose string and must not store HealthKit data in iCloud. | Engineering |
| **Apple 5.1.1(v) account deletion** | Apps that support account creation must let users delete their account in-app. | Add in-app "Delete account" that deletes family profiles and records too, with confirmation. | Engineering |
| **Apple 2.3 / 2.3.7 accurate metadata** | No misleading claims, no competitor names or irrelevant keywords. | Already applied in `02-metadata/apple-metadata.md`. | ASO |
| **Google Play: Health apps declaration** | All apps must complete the Health apps declaration under App content. Health features have to be declared accurately. | Declare the medical information, symptom/urgency guidance, medical records and period/pregnancy tracking features that are live. | Product |
| **Google Play: Health content and services** | No misleading health claims. Apps with medical functionality may need regulatory clearance, and unapproved medical functionality must include disclaimers. | Keep the disclaimers. Get a written legal view on whether urgency guidance counts as regulated **Software as a Medical Device** in Egypt (Egyptian Drug Authority), and keep it on file. | Legal |
| **Google Play: Data safety and User Data policy** | Declare all collection and sharing. Health data is sensitive. You need a privacy policy link inside the app and on the listing, plus a web-based account deletion URL. | Complete the Data safety form truthfully and give an account deletion URL. | Engineering + legal |
| **Google Play: Organization account** | Health apps are expected to be published by organizations. Personal accounts created after Nov 2023 must run a closed test (12+ testers, 14 days). | Use an Organization account. | Ops |
| **Egypt PDPL (Law 151/2020)** | Health data is "sensitive personal data". It needs explicit consent, licensing or permits from the Personal Data Protection Center, and cross-border transfer rules apply. | Explicit consent screen in Arabic. Confirm the licensing status and data-hosting location with counsel. | Legal |
| **Medication and pharmacy** | Dispensing and online sale of medicines are regulated by the Egyptian Drug Authority. | HAYAI *routes* users to licensed pharmacies. It does not sell or dispense. Keep the copy as "support", not "order medicines" (unless you partner with a licensed pharmacy). | Legal |
| **Blood and blood products** | Blood collection and supply are regulated, and commercial blood trading is prohibited. | Frame as "find blood banks and donation guidance". No listings that pair buyers and sellers. | Legal + product |
| **Emergency** | HAYAI is not an emergency service. | 123 is shown in the first screen of every urgent result. Emergency routing never delays a call to 123. | Product |

---

## 2. Apple App Store Connect: Step by Step

### 2.1 Before you upload (Weeks 1-4)
1. Agreements, Tax and Banking are accepted (needed even for free apps).
2. Create the app: My Apps, then "+", then New App. Platform iOS. Name `HAYAI: أقرب مستشفى أو دكتور`. **Primary language Arabic.** Choose the Bundle ID and SKU.
3. App Information: Category Medical / Health & Fitness, content rights, age rating questionnaire.
4. App Privacy: fill in data types (Health & Fitness, Sensitive Info, Location, Contact Info, Identifiers, Usage Data, Diagnostics). Mark each as linked to the user and not used for tracking (only if that's true).
5. Pricing and Availability: Free. **Availability: Egypt only** for v1.0. That avoids reviewer confusion about coverage and keeps the listing focused.

### 2.2 Version 1.0 page
1. Paste the AR and EN metadata from `02-metadata/apple-metadata.md` (name, subtitle, keywords, promo, description, What's New).
2. Upload screenshots (6.9", 8 per locale).
3. Select the build (uploaded from Xcode or CI, and processed).
4. **App Review Information:**
   - Sign-in: provide a **demo account** with a pre-filled family profile (fictional data), and make sure no OTP to an Egyptian phone number is required. Add a bypass code, because reviewers can't receive Egyptian SMS.
   - Contact: an English-speaking person reachable during Cupertino hours.
   - **Notes:** paste section 2.3.
   - Attach a 2-3 minute screen recording showing the urgency flow, emergency (123) handling, availability timestamps and account deletion.
5. **Version release: "Manually release this version".**
6. Submit for Review on **Wed 2026-10-28**.

### 2.3 App Review notes (paste into "Notes")

```
HAYAI is a patient healthcare NAVIGATION app for Egypt. It helps patients and family caregivers understand how urgent a situation may be, which medical specialty is appropriate, where care is available (hospitals, doctors, services), estimated waiting times reported by providers, and what to do next.

HAYAI does NOT diagnose, treat or prescribe. All guidance screens show: "HAYAI provides guidance, not a diagnosis. In an emergency call 123." (123 is Egypt's ambulance number). Any result suggesting urgent care shows a one-tap 123 call button at the top.

Methodology (Guideline 1.4.1): urgency and specialty guidance is generated by an AI model constrained by clinical triage rules reviewed by licensed Egyptian physicians [names/credentials on request]. Availability and waiting-time data come directly from partner providers and are shown with a "last updated" timestamp; they are estimates, and users are told to confirm with the provider.

Developer: HAYAI is published by [legal entity name], a registered company in Egypt providing this service (Guideline 5.1.1(ix)).

Data: health data is used only to provide the service, never for advertising, and is not shared with third parties for marketing (Guideline 5.1.3). Users can delete their account and all family profiles in Settings > Account > Delete account.

Demo account: [username] / [password]. OTP bypass code: [code].
The app is available in Egypt only. Arabic is the primary language; switch to English in Settings > Language.
```
> Before pasting, replace the bracketed items with real values. These are the only placeholders in the package, because they are credentials and the legal entity name, which only you have.

### 2.4 After approval
- The status becomes "Pending Developer Release". **Don't release** until Wed 2026-11-18 at 09:00 Cairo time.
- Optional: turn on **Phased Release for Automatic Updates**. It affects updates only; the first version is available to everyone.

---

## 3. Google Play Console: Step by Step

### 3.1 Setup (Weeks 1-4)
1. Create the app: default language **Arabic - ar**, App, Free. Accept the declarations.
2. **Dashboard, then "Set up your app"**, and complete each item:
   - Privacy policy URL
   - App access: give demo credentials and the OTP bypass
   - Ads: "No" (if true)
   - Content rating: IARC questionnaire. Answer "Yes" to medical information where asked.
   - Target audience: **18+** (parents manage children's profiles; the app isn't directed at children)
   - News app: No
   - Data safety: all health, location and personal info types, encryption in transit, deletion URL
   - Government app: No
   - Financial features: None
   - **Health apps declaration:** tick every applicable health feature that's live in the build
3. **Store listing:** paste the AR default listing and add the en-US translation from `02-metadata/google-metadata.md`. Upload graphics.
4. **Store settings:** Category Medical, tags, contact email, website.
5. **Countries/regions:** Egypt only for v1.0.

### 3.2 Testing and pre-registration (Week 5)
1. Internal testing, then closed testing (Wed 2026-10-21). If you're on a personal account, closed testing must run 14+ days with 12+ opted-in testers before production access.
2. **Pre-registration:** Grow users, then Pre-registration. Available once the app is in a testing track. Egypt only.

### 3.3 Production submission (Wed 2026-10-28)
1. **Publishing overview: turn on Managed publishing.**
2. Production, then Create new release. Upload the AAB, add AR and EN release notes (What's New text from `apple-metadata.md` works here too), and set the **staged rollout to 20%**.
3. Send for review. Once approved, it waits in "Ready to publish".
4. On Wed 2026-11-18 at 09:00 Cairo time, click **Publish**. Increase the rollout to 50% on Sun 2026-11-22 and 100% on Tue 2026-11-24 if vitals are healthy.

---

## 4. Common Rejection Reasons for Health Apps, and Prevention

| Rejection reason | Prevention |
|---|---|
| Apple 1.4.1: "App provides medical guidance without disclaimers or methodology" | Keep disclaimers on every result, include the methodology in review notes, and show "consult a doctor" CTAs |
| Apple 5.1.1(ix): submitted by an individual | Organization account |
| Apple 2.1: reviewer couldn't log in (Egyptian OTP) | Demo account plus OTP bypass |
| Apple 2.3.1 / Play misleading claims: feature in description not found | Run the feature-truth matrix and remove unreleased features from the copy |
| Apple 5.1.1(v): no in-app account deletion | Build in-app deletion |
| Play: Data safety mismatch with detected SDK behaviour | Audit SDKs (analytics, crash, maps). Declare everything they collect. |
| Play: Health apps declaration incomplete or inaccurate | Fill in during Week 4. Re-check at submission. |
| Play: Sensitive permissions (background location) | Use foreground location only. Don't request background location. |
| Either: emergency claims ("we dispatch ambulances") | Never claim dispatch unless a licensed ambulance partner does it. Say "medical transportation options". |
