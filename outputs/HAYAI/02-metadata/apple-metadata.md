# HAYAI - Apple App Store Metadata (Copy-Paste Ready)

**Storefront:** Egypt (EG) | **Localizations:** Arabic (primary) + English (U.S.) (secondary)
**Generated:** 2026-09-23 | **Validation:** Python `len()` on Unicode strings (characters). UTF-8 bytes are also shown for the keyword field.

> Paste each block exactly as written, between the fences. Do not add spaces after commas in the keyword field.
> **Assumption to verify in App Store Connect:** the Egypt storefront indexes both the Arabic and the English (U.S.) localizations. If it does, you get 2 x 100 keyword characters, so the two keyword fields below are written so they don't repeat each other or any word already in the name/subtitle.

---

## Category Decision

| Field | Value | Justification |
|---|---|---|
| Primary category | **Medical** | Every direct competitor fetched from Google Play (EG) is in Medical: Vezeeta, Altibbi, Shezlong, Chefaa, Yodawy, CliniDo, Andalusia. HAYAI's core job (urgency guidance, hospital/ICU/emergency routing, insurance, blood) is medical care navigation, which is exactly what Medical-category browsers are looking for. |
| Secondary category | **Health & Fitness** | Adds browse exposure for the wellness and allied-health module (period tracking, pregnancy, children, nutrition, physiotherapy), where Egyptian apps such as Aziza (100K+ installs, Health & Fitness) compete. The secondary category doesn't affect keyword ranking and carries no downside. |
| Review implication | | Medical apps get extra scrutiny under Guidelines 1.4.1 and 5.1.1(ix). Include the review notes from `04-launch/submission-guide.md`. |

---

## ARABIC LOCALIZATION (Primary)

### App Name (27/30)
```
HAYAI: أقرب مستشفى أو دكتور
```
Meaning: "HAYAI: nearest hospital or doctor". It leads with hospital-finding, not booking. "أو" is a separate word, so "مستشفى" and "دكتور" are indexed as clean tokens. An attached "و" would produce "ودكتور", which may not match searches.

### Subtitle (30/30)
```
طوارئ، عناية مركزة، وقت انتظار
```
Meaning: "Emergency, ICU, waiting time". These are the three highest-differentiation terms, and none of the Egyptian competitors we checked owns them in their metadata.

### Keywords (95/100 characters, 173 UTF-8 bytes, 18 terms)
```
طبيب,اسعاف,تأمين,طبي,صيدلية,بنك,الدم,تمريض,منزلي,كشف,اعراض,تخصص,عيادة,حجز,رعاية,سرير,حامل,اطفال
```
- Checks: no duplicates, no spaces after commas, no words repeated from the name or subtitle, no competitor brands.
- Apple combines keyword tokens with the name and subtitle, so this field also covers phrases like أقرب مستشفى, مستشفى طوارئ, سرير عناية مركزة, بنك الدم, تمريض منزلي, تأمين طبي, حجز كشف, دكتور اطفال, دكتور حامل, اسعاف.
- The unhamzated spellings (اسعاف, اعراض, اطفال) are deliberate: that's how most Egyptians type on phone keyboards.
- **Byte-safe fallback.** Use this only if App Store Connect rejects the field for length (some multi-byte scripts have been reported to count bytes):
```
طبيب,اسعاف,تأمين,صيدلية,بنك,الدم,تمريض,كشف,اعراض,حجز
```
(52 characters / 95 bytes)

### Promotional Text (139/170, editable anytime without review)
```
مش عارف تروح لأنهي دكتور أو مستشفى؟ قول لـ HAYAI إيه اللي حاصل، واعرف خطوتك الجاية: التخصص المناسب، الأماكن المتاحة، ووقت الانتظار المتوقع.
```

### Description (2121/4000)
```
مش عارف تروح لأنهي دكتور؟ ولا أنهي مستشفى تقدر تستقبلك؟ ولا هتستنى قد إيه؟ HAYAI بيساعدك تعرف خطوتك الجاية.

احكي لـ HAYAI إيه اللي حاصل، ليك أو لبابا أو ماما أو لابنك، بكلامك العادي. HAYAI بيساعدك تفهم الموضوع مستعجل قد إيه، وأنهي تخصص مناسب، وفين الرعاية متاحة، وتعمل إيه بعد كده. HAYAI بيقدم إرشاد مش تشخيص، ومش بديل عن الدكتور.

في حالة الطوارئ
لو فيه ألم في الصدر، صعوبة في التنفس، نزيف شديد، إغماء، علامات جلطة، أو أي حالة تهدد الحياة: اتصل بالإسعاف على 123 أو روح أقرب طوارئ فورًا. ماتستناش التطبيق.

افهم
• إرشاد صحي بالعربي أو بالإنجليزي: اوصف اللي حاسس بيه واعرف معلومات واضحة وعملية
• إرشاد لدرجة الاستعجال: محتاج طوارئ، ولا كشف قريب، ولا راحة ومتابعة في البيت؟
• اختيار التخصص: اعرف أنهي دكتور بيتعامل مع حالتك

لاقي
• ترشيح دكتور حسب التخصص والمكان واللي يهمك
• ترشيح مستشفى فيها القسم أو الخدمة اللي محتاجها
• خدمات تانية: تحاليل، أشعة، علاج طبيعي، تمريض منزلي وأكتر

اعرف
• أماكن متاحة ووقت انتظار متوقع، من مقدمي الخدمة اللي بيشاركوا البيانات دي مع HAYAI
• التأمين الطبي: اعرف تأمينك ممكن يغطي إيه قبل ما تروح
• دليل دخول المستشفى: تاخد معاك إيه، تسأل عن إيه، وتتوقع إيه

اتحرك
• توجيه لأقرب طوارئ
• توجيه للعناية المركزة: مستشفيات بتعلن عن أماكن رعاية حرجة متاحة
• وسائل نقل طبي
• الدم ومشتقاته: بنوك الدم وإرشادات التبرع
• دعم في الأدوية والصيدليات

كمّل
• ملفك الصحي وسجلاتك الطبية في مكان واحد، ليك ولعيلتك
• رعاية منزلية وتذكير بالمتابعة
• صحتك كل يوم: صحة المرأة والدورة الشهرية، الحمل، صحة الأطفال، التغذية، والعلاج الطبيعي

معمول للعيلة المصرية
كتير مننا بيرتب علاج حد تاني: أم، أب، أو طفل. مع HAYAI تقدر تعمل ملف لكل فرد في العيلة، وتتحرك بسرعة، وتدي الدكتور المعلومات الصح.

بياناتك
بياناتك الصحية خاصة ومحمية. HAYAI مابيبيعش بياناتك الشخصية. اقرا سياسة الخصوصية عشان تعرف بنستخدم بياناتك إزاي.

مهم
HAYAI بيقدم معلومات صحية وإرشاد للتنقل في الرعاية الصحية بس. مابيشخصش، ومابيعالجش، ومابيكتبش أدوية، ومش بديل عن استشارة الطبيب. استشير دكتور مختص دايمًا. الأماكن المتاحة ووقت الانتظار تقديرية من مقدمي الخدمة وممكن تتغير، فأكد مع المكان قبل ما تروح. شبكة مقدمي الخدمة في HAYAI بتكبر، والأماكن المتاحة بتظهر بس لما مقدم الخدمة يشاركها.

قول لـ HAYAI محتاج إيه، وHAYAI يساعدك تعرف تعمل إيه بعد كده.
```

### What's New, v1.0 (141/4000)
```
أول إصدار من HAYAI في مصر. قول لـ HAYAI إيه اللي حاصل، واعرف التخصص المناسب، والأماكن المتاحة، ووقت الانتظار المتوقع. في الطوارئ اتصل بـ 123.
```

---

## ENGLISH (U.S.) LOCALIZATION (Secondary)

### App Name (29/30)
```
HAYAI: Find Hospital & Doctor
```

### Subtitle (27/30)
```
Emergency, ICU & wait times
```

### Keywords (96/100, 14 terms)
```
er,ambulance,clinic,specialist,symptoms,insurance,pharmacy,blood,bank,nurse,home,care,near,egypt
```
- Checks: no duplicates, no spaces after commas, no words repeated from the name or subtitle, no competitor brands.
- Token combinations cover queries like "hospital near me", "er near me", "emergency hospital egypt", "icu hospital", "blood bank", "home nurse", "home care", "medical insurance egypt", "doctor specialist" and symptom-type queries (without making symptom-checker claims in the copy).
- **Why "hospital" alone isn't enough:** on the EG storefront, the iTunes Search API returned **15 of 15 hospital games or kids' apps** for "hospital" (fetched 2026-09-23). The head term is intent-polluted, so it's paired with "find", "near", "er" and "icu".

### Promotional Text (162/170)
```
Not sure which doctor, specialty or hospital you need? Tell HAYAI what's happening and get a clear next step: where to go, what's available and the expected wait.
```

### Description (2874/4000)
```
Not sure which doctor you need, which hospital can see you, or how long you'll wait? HAYAI helps you figure out what to do next.

Tell HAYAI what's happening, for yourself, a parent or a child, in your own words. HAYAI helps you understand how urgent it may be, which specialty fits, where care is available, and what your next step is. HAYAI gives guidance, not a diagnosis, and it does not replace a doctor.

IN AN EMERGENCY
If someone has chest pain, trouble breathing, severe bleeding, fainting, signs of a stroke or any life-threatening condition, call 123 (Egypt ambulance) or go to the nearest emergency department now. Do not wait for the app.

UNDERSTAND
• Health guidance in plain Arabic or English: describe what you feel and get clear, practical information
• Urgency guidance: does this look like it needs emergency care, a doctor visit soon, or rest and monitoring at home?
• Specialty matching: find out which kind of doctor usually handles your concern

FIND
• Doctor matching by specialty, location and what matters to you
• Hospital matching: hospitals that offer the department or service you need
• Service matching: labs, scans, physiotherapy, home nursing and more

KNOW
• Verified availability and estimated waiting times, shown where providers share them with HAYAI
• Insurance and coverage guidance: understand what your plan may cover before you go
• Hospitalization guide: what to bring, what to ask and what to expect

ACT
• Emergency routing to nearby emergency departments
• ICU and critical-care routing to hospitals that report critical-care capacity
• Medical transportation options
• Blood and blood products: find blood banks and donation guidance
• Medication and pharmacy support

CONTINUE
• Your health profile and medical records in one place, for you and your family
• Home care and follow-up reminders
• Wellness and allied health: women's health and period tracking, pregnancy, children's health, nutrition and physiotherapy

MADE FOR FAMILIES IN EGYPT
Many of us arrange care for someone else: a mother, a father, a child. HAYAI lets you keep a profile for each family member, so you can act quickly and give doctors the right information.

YOUR DATA
Your health information is private and protected. HAYAI does not sell your personal data. Read our Privacy Policy to see how your data is used.

IMPORTANT
HAYAI provides health information and care-navigation guidance only. It does not diagnose, treat or prescribe, and it is not a substitute for professional medical advice. Always consult a qualified doctor about your health. Availability and waiting times are estimates from healthcare providers and can change; please confirm with the provider before you go. HAYAI's provider network is growing, and availability is shown only where a provider shares it.

Tell HAYAI what you need. HAYAI helps you figure out what to do next.
```

### What's New, v1.0 (162/4000)
```
HAYAI's first release in Egypt. Tell HAYAI what's happening and see the right specialty, where care is available and the expected wait. In an emergency, call 123.
```

---

## Character Count Validation

| Field | Count | Status |
|---|---|---|
| AR Name | 27 / 30 | PASS |
| AR Subtitle | 30 / 30 | PASS |
| AR Keywords | 95 / 100 | PASS |
| AR Keywords (byte-safe fallback) | 52 / 100 | PASS |
| AR Promotional Text | 139 / 170 | PASS |
| AR Description | 2121 / 4000 | PASS |
| AR What's New | 141 / 4000 | PASS |
| EN Name | 29 / 30 | PASS |
| EN Subtitle | 27 / 30 | PASS |
| EN Keywords | 96 / 100 | PASS |
| EN Promotional Text | 162 / 170 | PASS |
| EN Description | 2874 / 4000 | PASS |
| EN What's New | 162 / 4000 | PASS |

---

## Other App Store Connect Fields

| Field | Value |
|---|---|
| Support URL | Required. A live page with Arabic + English contact options. Confirm the final domain. |
| Marketing URL | Optional. A landing page that uses the same navigation positioning. |
| Privacy Policy URL | **Required.** Must cover health data, AI processing, family profiles, location, retention and deletion, in Arabic and English. |
| Copyright | 2026 followed by the registered legal entity name (must be an organization; see Guideline 5.1.1(ix)) |
| Age rating | Answer the questionnaire honestly. Medical/treatment information is present, so expect a rating above 4+. Do not under-declare. |
| Price | Free (assumption) |

---

## Compliance Notes on This Copy (Guidelines 1.4.1, 2.3, 2.3.7)

- **No diagnosis claim.** "Guidance, not a diagnosis" appears in paragraph 2 and again in the IMPORTANT section.
- **The emergency instruction (call 123) sits above the feature list**, so readers see it early.
- **No unverifiable claims.** There are no superlatives ("#1", "best", "fastest"), no guaranteed waiting times and no guaranteed ICU beds. Availability is always described as "estimated", "where providers share it" and "confirm before you go".
- **No competitor brand names in any field.** Do not add فيزيتا / Vezeeta / الطبي / Altibbi to the keywords (Guideline 2.3.7).
- **"YOUR DATA" / "بياناتك" is only true if HAYAI does not sell data.** Legal and engineering must confirm this before submission. If it turns out to be untrue, delete the sentence; don't soften it.
- **"Verified availability" requires a real verification process.** Document it (source, refresh frequency, timestamp shown in the UI) in the App Review notes.
