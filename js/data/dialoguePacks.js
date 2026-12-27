/**
 * The Chrono-Tavern | All 200 Canonical Dialogue Packs (Design Bible Section 12.3)
 * 20 Characters x 10 Situational Packs with non-repetition tracking.
 */
(function (root) {
  'use strict';
  const CT = (root.CT = root.CT || {});
  CT.DATA = CT.DATA || {};

  CT.DATA.DIALOGUE_PACKS = {
  "ARTHUR": [
    {
      "id": "D_ARTHUR_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "قف مكانك. لن أسمح للخطر بالمرور من خلفي.",
      "textEn": "Hold right there. I won't let danger slip past my back.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الوعد ليس زينة للكلام؛ إنه طريق ينتظر أن تمشيه.",
          "replyEn": "A promise isn't mere ornament; it's a road waiting to be walked."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب تفسيراً الآن. أثبت لي لاحقاً أنني أستطيع الاعتماد عليك.",
          "replyEn": "I won't ask for an explanation now. Show me later that I can count on you."
        }
      ]
    },
    {
      "id": "D_ARTHUR_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "الحارس الجيد يعرف متى يفسح المجال لرفاقه.",
      "textEn": "A good guardian knows when to make way for their allies.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الوعد ليس زينة للكلام؛ إنه طريق ينتظر أن تمشيه.",
          "replyEn": "A promise isn't mere ornament; it's a road waiting to be walked."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب تفسيراً الآن. أثبت لي لاحقاً أنني أستطيع الاعتماد عليك.",
          "replyEn": "I won't ask for an explanation now. Show me later that I can count on you."
        }
      ]
    },
    {
      "id": "D_ARTHUR_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "الحارس الجيد يعرف متى يفسح المجال لرفاقه.",
      "textEn": "A good guardian knows when to make way for their allies.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الوعد ليس زينة للكلام؛ إنه طريق ينتظر أن تمشيه.",
          "replyEn": "A promise isn't mere ornament; it's a road waiting to be walked."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب تفسيراً الآن. أثبت لي لاحقاً أنني أستطيع الاعتماد عليك.",
          "replyEn": "I won't ask for an explanation now. Show me later that I can count on you."
        }
      ]
    },
    {
      "id": "D_ARTHUR_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "الوعد ليس زينة للكلام؛ إنه طريق ينتظر أن تمشيه.",
      "textEn": "A promise isn't mere ornament; it's a road waiting to be walked.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الوعد ليس زينة للكلام؛ إنه طريق ينتظر أن تمشيه.",
          "replyEn": "A promise isn't mere ornament; it's a road waiting to be walked."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب تفسيراً الآن. أثبت لي لاحقاً أنني أستطيع الاعتماد عليك.",
          "replyEn": "I won't ask for an explanation now. Show me later that I can count on you."
        }
      ]
    },
    {
      "id": "D_ARTHUR_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "الحارس الجيد يعرف متى يفسح المجال لرفاقه.",
      "textEn": "A good guardian knows when to make way for their allies.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الوعد ليس زينة للكلام؛ إنه طريق ينتظر أن تمشيه.",
          "replyEn": "A promise isn't mere ornament; it's a road waiting to be walked."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب تفسيراً الآن. أثبت لي لاحقاً أنني أستطيع الاعتماد عليك.",
          "replyEn": "I won't ask for an explanation now. Show me later that I can count on you."
        }
      ]
    },
    {
      "id": "D_ARTHUR_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "لن أطلب تفسيراً الآن. أثبت لي لاحقاً أنني أستطيع الاعتماد عليك.",
      "textEn": "I won't ask for an explanation now. Show me later that I can count on you.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الوعد ليس زينة للكلام؛ إنه طريق ينتظر أن تمشيه.",
          "replyEn": "A promise isn't mere ornament; it's a road waiting to be walked."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "لن أطلب تفسيراً الآن. أثبت لي لاحقاً أنني أستطيع الاعتماد عليك.",
          "replyEn": "I won't ask for an explanation now. Show me later that I can count on you."
        }
      ]
    },
    {
      "id": "D_ARTHUR_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "قف مكانك. لن أسمح للخطر بالمرور من خلفي.",
      "textEn": "Hold right there. I won't let danger slip past my back.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الوعد ليس زينة للكلام؛ إنه طريق ينتظر أن تمشيه.",
          "replyEn": "A promise isn't mere ornament; it's a road waiting to be walked."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب تفسيراً الآن. أثبت لي لاحقاً أنني أستطيع الاعتماد عليك.",
          "replyEn": "I won't ask for an explanation now. Show me later that I can count on you."
        }
      ]
    },
    {
      "id": "D_ARTHUR_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "الوعد ليس زينة للكلام؛ إنه طريق ينتظر أن تمشيه.",
      "textEn": "A promise isn't mere ornament; it's a road waiting to be walked.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الوعد ليس زينة للكلام؛ إنه طريق ينتظر أن تمشيه.",
          "replyEn": "A promise isn't mere ornament; it's a road waiting to be walked."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "لن أطلب تفسيراً الآن. أثبت لي لاحقاً أنني أستطيع الاعتماد عليك.",
          "replyEn": "I won't ask for an explanation now. Show me later that I can count on you."
        }
      ]
    },
    {
      "id": "D_ARTHUR_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "لن أطلب تفسيراً الآن. أثبت لي لاحقاً أنني أستطيع الاعتماد عليك.",
      "textEn": "I won't ask for an explanation now. Show me later that I can count on you.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الوعد ليس زينة للكلام؛ إنه طريق ينتظر أن تمشيه.",
          "replyEn": "A promise isn't mere ornament; it's a road waiting to be walked."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب تفسيراً الآن. أثبت لي لاحقاً أنني أستطيع الاعتماد عليك.",
          "replyEn": "I won't ask for an explanation now. Show me later that I can count on you."
        }
      ]
    },
    {
      "id": "D_ARTHUR_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "لن أطلب تفسيراً الآن. أثبت لي لاحقاً أنني أستطيع الاعتماد عليك.",
      "textEn": "I won't ask for an explanation now. Show me later that I can count on you.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الوعد ليس زينة للكلام؛ إنه طريق ينتظر أن تمشيه.",
          "replyEn": "A promise isn't mere ornament; it's a road waiting to be walked."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب تفسيراً الآن. أثبت لي لاحقاً أنني أستطيع الاعتماد عليك.",
          "replyEn": "I won't ask for an explanation now. Show me later that I can count on you."
        }
      ]
    }
  ],
  "NOVA": [
    {
      "id": "D_NOVA_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "ابتعد عن الجهاز. لا تلمس شيئاً لا تعرفه.",
      "textEn": "Step back from the device. Don't touch what you don't understand.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "النظام الذي لا يسمح بالسؤال يتحول إلى قفص.",
          "replyEn": "A system that forbids questions eventually turns into a cage."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أعيد ضبط الذاكرة كي يبدو الخطأ كأنه لم يحدث.",
          "replyEn": "I won't reset memory just to pretend a mistake never happened."
        }
      ]
    },
    {
      "id": "D_NOVA_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "النتيجة لا تكفي؛ أريد أن أعرف كيف وصلنا إليها.",
      "textEn": "The result isn't enough; I want to know how we got there.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "النظام الذي لا يسمح بالسؤال يتحول إلى قفص.",
          "replyEn": "A system that forbids questions eventually turns into a cage."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أعيد ضبط الذاكرة كي يبدو الخطأ كأنه لم يحدث.",
          "replyEn": "I won't reset memory just to pretend a mistake never happened."
        }
      ]
    },
    {
      "id": "D_NOVA_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "النتيجة لا تكفي؛ أريد أن أعرف كيف وصلنا إليها.",
      "textEn": "The result isn't enough; I want to know how we got there.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "النظام الذي لا يسمح بالسؤال يتحول إلى قفص.",
          "replyEn": "A system that forbids questions eventually turns into a cage."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أعيد ضبط الذاكرة كي يبدو الخطأ كأنه لم يحدث.",
          "replyEn": "I won't reset memory just to pretend a mistake never happened."
        }
      ]
    },
    {
      "id": "D_NOVA_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "النظام الذي لا يسمح بالسؤال يتحول إلى قفص.",
      "textEn": "A system that forbids questions eventually turns into a cage.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "النظام الذي لا يسمح بالسؤال يتحول إلى قفص.",
          "replyEn": "A system that forbids questions eventually turns into a cage."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أعيد ضبط الذاكرة كي يبدو الخطأ كأنه لم يحدث.",
          "replyEn": "I won't reset memory just to pretend a mistake never happened."
        }
      ]
    },
    {
      "id": "D_NOVA_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "النتيجة لا تكفي؛ أريد أن أعرف كيف وصلنا إليها.",
      "textEn": "The result isn't enough; I want to know how we got there.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "النظام الذي لا يسمح بالسؤال يتحول إلى قفص.",
          "replyEn": "A system that forbids questions eventually turns into a cage."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أعيد ضبط الذاكرة كي يبدو الخطأ كأنه لم يحدث.",
          "replyEn": "I won't reset memory just to pretend a mistake never happened."
        }
      ]
    },
    {
      "id": "D_NOVA_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "لن أعيد ضبط الذاكرة كي يبدو الخطأ كأنه لم يحدث.",
      "textEn": "I won't reset memory just to pretend a mistake never happened.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "النظام الذي لا يسمح بالسؤال يتحول إلى قفص.",
          "replyEn": "A system that forbids questions eventually turns into a cage."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "لن أعيد ضبط الذاكرة كي يبدو الخطأ كأنه لم يحدث.",
          "replyEn": "I won't reset memory just to pretend a mistake never happened."
        }
      ]
    },
    {
      "id": "D_NOVA_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "ابتعد عن الجهاز. لا تلمس شيئاً لا تعرفه.",
      "textEn": "Step back from the device. Don't touch what you don't understand.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "النظام الذي لا يسمح بالسؤال يتحول إلى قفص.",
          "replyEn": "A system that forbids questions eventually turns into a cage."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أعيد ضبط الذاكرة كي يبدو الخطأ كأنه لم يحدث.",
          "replyEn": "I won't reset memory just to pretend a mistake never happened."
        }
      ]
    },
    {
      "id": "D_NOVA_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "النظام الذي لا يسمح بالسؤال يتحول إلى قفص.",
      "textEn": "A system that forbids questions eventually turns into a cage.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "النظام الذي لا يسمح بالسؤال يتحول إلى قفص.",
          "replyEn": "A system that forbids questions eventually turns into a cage."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "لن أعيد ضبط الذاكرة كي يبدو الخطأ كأنه لم يحدث.",
          "replyEn": "I won't reset memory just to pretend a mistake never happened."
        }
      ]
    },
    {
      "id": "D_NOVA_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "لن أعيد ضبط الذاكرة كي يبدو الخطأ كأنه لم يحدث.",
      "textEn": "I won't reset memory just to pretend a mistake never happened.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "النظام الذي لا يسمح بالسؤال يتحول إلى قفص.",
          "replyEn": "A system that forbids questions eventually turns into a cage."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أعيد ضبط الذاكرة كي يبدو الخطأ كأنه لم يحدث.",
          "replyEn": "I won't reset memory just to pretend a mistake never happened."
        }
      ]
    },
    {
      "id": "D_NOVA_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "لن أعيد ضبط الذاكرة كي يبدو الخطأ كأنه لم يحدث.",
      "textEn": "I won't reset memory just to pretend a mistake never happened.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "النظام الذي لا يسمح بالسؤال يتحول إلى قفص.",
          "replyEn": "A system that forbids questions eventually turns into a cage."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أعيد ضبط الذاكرة كي يبدو الخطأ كأنه لم يحدث.",
          "replyEn": "I won't reset memory just to pretend a mistake never happened."
        }
      ]
    }
  ],
  "SEER": [
    {
      "id": "D_SEER_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "لا تسأل من أين أتيت؛ اسأل لماذا ترك الباب مفتوحاً.",
      "textEn": "Don't ask where I came from; ask why the door was left open.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الحقيقة التي تنتزعها تصبح أكثر وحدة.",
          "replyEn": "A truth seized by force grows lonelier."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأقول اسمي عندما أستطيع تحمل ما يرافقه.",
          "replyEn": "I will speak my name once I can bear what comes with it."
        }
      ]
    },
    {
      "id": "D_SEER_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "الأثر أصدق من النبوءة.",
      "textEn": "A trace speaks truer than prophecy.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الحقيقة التي تنتزعها تصبح أكثر وحدة.",
          "replyEn": "A truth seized by force grows lonelier."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأقول اسمي عندما أستطيع تحمل ما يرافقه.",
          "replyEn": "I will speak my name once I can bear what comes with it."
        }
      ]
    },
    {
      "id": "D_SEER_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "الأثر أصدق من النبوءة.",
      "textEn": "A trace speaks truer than prophecy.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الحقيقة التي تنتزعها تصبح أكثر وحدة.",
          "replyEn": "A truth seized by force grows lonelier."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأقول اسمي عندما أستطيع تحمل ما يرافقه.",
          "replyEn": "I will speak my name once I can bear what comes with it."
        }
      ]
    },
    {
      "id": "D_SEER_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "الحقيقة التي تنتزعها تصبح أكثر وحدة.",
      "textEn": "A truth seized by force grows lonelier.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الحقيقة التي تنتزعها تصبح أكثر وحدة.",
          "replyEn": "A truth seized by force grows lonelier."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأقول اسمي عندما أستطيع تحمل ما يرافقه.",
          "replyEn": "I will speak my name once I can bear what comes with it."
        }
      ]
    },
    {
      "id": "D_SEER_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "الأثر أصدق من النبوءة.",
      "textEn": "A trace speaks truer than prophecy.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الحقيقة التي تنتزعها تصبح أكثر وحدة.",
          "replyEn": "A truth seized by force grows lonelier."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأقول اسمي عندما أستطيع تحمل ما يرافقه.",
          "replyEn": "I will speak my name once I can bear what comes with it."
        }
      ]
    },
    {
      "id": "D_SEER_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "سأقول اسمي عندما أستطيع تحمل ما يرافقه.",
      "textEn": "I will speak my name once I can bear what comes with it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الحقيقة التي تنتزعها تصبح أكثر وحدة.",
          "replyEn": "A truth seized by force grows lonelier."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "سأقول اسمي عندما أستطيع تحمل ما يرافقه.",
          "replyEn": "I will speak my name once I can bear what comes with it."
        }
      ]
    },
    {
      "id": "D_SEER_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "لا تسأل من أين أتيت؛ اسأل لماذا ترك الباب مفتوحاً.",
      "textEn": "Don't ask where I came from; ask why the door was left open.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الحقيقة التي تنتزعها تصبح أكثر وحدة.",
          "replyEn": "A truth seized by force grows lonelier."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأقول اسمي عندما أستطيع تحمل ما يرافقه.",
          "replyEn": "I will speak my name once I can bear what comes with it."
        }
      ]
    },
    {
      "id": "D_SEER_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "الحقيقة التي تنتزعها تصبح أكثر وحدة.",
      "textEn": "A truth seized by force grows lonelier.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الحقيقة التي تنتزعها تصبح أكثر وحدة.",
          "replyEn": "A truth seized by force grows lonelier."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "سأقول اسمي عندما أستطيع تحمل ما يرافقه.",
          "replyEn": "I will speak my name once I can bear what comes with it."
        }
      ]
    },
    {
      "id": "D_SEER_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "سأقول اسمي عندما أستطيع تحمل ما يرافقه.",
      "textEn": "I will speak my name once I can bear what comes with it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الحقيقة التي تنتزعها تصبح أكثر وحدة.",
          "replyEn": "A truth seized by force grows lonelier."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأقول اسمي عندما أستطيع تحمل ما يرافقه.",
          "replyEn": "I will speak my name once I can bear what comes with it."
        }
      ]
    },
    {
      "id": "D_SEER_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "سأقول اسمي عندما أستطيع تحمل ما يرافقه.",
      "textEn": "I will speak my name once I can bear what comes with it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الحقيقة التي تنتزعها تصبح أكثر وحدة.",
          "replyEn": "A truth seized by force grows lonelier."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأقول اسمي عندما أستطيع تحمل ما يرافقه.",
          "replyEn": "I will speak my name once I can bear what comes with it."
        }
      ]
    }
  ],
  "RIFQ": [
    {
      "id": "D_RIFQ_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "كل ما هنا قابل للتفاوض، إلا المدفأة.",
      "textEn": "Everything here is up for barter—except the fireplace.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أعدت شيئاً لصاحبه؟ هذا أغرب من العثور على كنز.",
          "replyEn": "You returned something to its owner? That's rarer than finding treasure."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ قصة القطعة حتى يظهر صاحبها.",
          "replyEn": "I'll keep the keepsake's story safe until its owner appears."
        }
      ]
    },
    {
      "id": "D_RIFQ_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "المال ليس ما أخشاه؛ أخشى بيع آخر ذكرى.",
      "textEn": "Gold isn't what I fear losing; it's selling the very last memory.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أعدت شيئاً لصاحبه؟ هذا أغرب من العثور على كنز.",
          "replyEn": "You returned something to its owner? That's rarer than finding treasure."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ قصة القطعة حتى يظهر صاحبها.",
          "replyEn": "I'll keep the keepsake's story safe until its owner appears."
        }
      ]
    },
    {
      "id": "D_RIFQ_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "المال ليس ما أخشاه؛ أخشى بيع آخر ذكرى.",
      "textEn": "Gold isn't what I fear losing; it's selling the very last memory.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أعدت شيئاً لصاحبه؟ هذا أغرب من العثور على كنز.",
          "replyEn": "You returned something to its owner? That's rarer than finding treasure."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ قصة القطعة حتى يظهر صاحبها.",
          "replyEn": "I'll keep the keepsake's story safe until its owner appears."
        }
      ]
    },
    {
      "id": "D_RIFQ_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "أعدت شيئاً لصاحبه؟ هذا أغرب من العثور على كنز.",
      "textEn": "You returned something to its owner? That's rarer than finding treasure.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أعدت شيئاً لصاحبه؟ هذا أغرب من العثور على كنز.",
          "replyEn": "You returned something to its owner? That's rarer than finding treasure."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ قصة القطعة حتى يظهر صاحبها.",
          "replyEn": "I'll keep the keepsake's story safe until its owner appears."
        }
      ]
    },
    {
      "id": "D_RIFQ_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "المال ليس ما أخشاه؛ أخشى بيع آخر ذكرى.",
      "textEn": "Gold isn't what I fear losing; it's selling the very last memory.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أعدت شيئاً لصاحبه؟ هذا أغرب من العثور على كنز.",
          "replyEn": "You returned something to its owner? That's rarer than finding treasure."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ قصة القطعة حتى يظهر صاحبها.",
          "replyEn": "I'll keep the keepsake's story safe until its owner appears."
        }
      ]
    },
    {
      "id": "D_RIFQ_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "سأحفظ قصة القطعة حتى يظهر صاحبها.",
      "textEn": "I'll keep the keepsake's story safe until its owner appears.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أعدت شيئاً لصاحبه؟ هذا أغرب من العثور على كنز.",
          "replyEn": "You returned something to its owner? That's rarer than finding treasure."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "سأحفظ قصة القطعة حتى يظهر صاحبها.",
          "replyEn": "I'll keep the keepsake's story safe until its owner appears."
        }
      ]
    },
    {
      "id": "D_RIFQ_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "كل ما هنا قابل للتفاوض، إلا المدفأة.",
      "textEn": "Everything here is up for barter—except the fireplace.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أعدت شيئاً لصاحبه؟ هذا أغرب من العثور على كنز.",
          "replyEn": "You returned something to its owner? That's rarer than finding treasure."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ قصة القطعة حتى يظهر صاحبها.",
          "replyEn": "I'll keep the keepsake's story safe until its owner appears."
        }
      ]
    },
    {
      "id": "D_RIFQ_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "أعدت شيئاً لصاحبه؟ هذا أغرب من العثور على كنز.",
      "textEn": "You returned something to its owner? That's rarer than finding treasure.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أعدت شيئاً لصاحبه؟ هذا أغرب من العثور على كنز.",
          "replyEn": "You returned something to its owner? That's rarer than finding treasure."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "سأحفظ قصة القطعة حتى يظهر صاحبها.",
          "replyEn": "I'll keep the keepsake's story safe until its owner appears."
        }
      ]
    },
    {
      "id": "D_RIFQ_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "سأحفظ قصة القطعة حتى يظهر صاحبها.",
      "textEn": "I'll keep the keepsake's story safe until its owner appears.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أعدت شيئاً لصاحبه؟ هذا أغرب من العثور على كنز.",
          "replyEn": "You returned something to its owner? That's rarer than finding treasure."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ قصة القطعة حتى يظهر صاحبها.",
          "replyEn": "I'll keep the keepsake's story safe until its owner appears."
        }
      ]
    },
    {
      "id": "D_RIFQ_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "سأحفظ قصة القطعة حتى يظهر صاحبها.",
      "textEn": "I'll keep the keepsake's story safe until its owner appears.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أعدت شيئاً لصاحبه؟ هذا أغرب من العثور على كنز.",
          "replyEn": "You returned something to its owner? That's rarer than finding treasure."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ قصة القطعة حتى يظهر صاحبها.",
          "replyEn": "I'll keep the keepsake's story safe until its owner appears."
        }
      ]
    }
  ],
  "MIRA": [
    {
      "id": "D_MIRA_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "اجلس. لا أحتاج إلى معرفة قصتك كي أعرف أنك جائع.",
      "textEn": "Sit down. I don't need your life story to tell you're hungry.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الطعام أحياناً يعيد لوناً لا اسماً.",
          "replyEn": "Sometimes a warm meal brings back a color rather than a name."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أترك أحداً يأكل وحيداً إن كان يريد الصحبة.",
          "replyEn": "I won't let anyone eat alone if they'd rather have company."
        }
      ]
    },
    {
      "id": "D_MIRA_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "المائدة ليست مكافأة للناجحين فقط.",
      "textEn": "The table isn't a reward reserved only for the victorious.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الطعام أحياناً يعيد لوناً لا اسماً.",
          "replyEn": "Sometimes a warm meal brings back a color rather than a name."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أترك أحداً يأكل وحيداً إن كان يريد الصحبة.",
          "replyEn": "I won't let anyone eat alone if they'd rather have company."
        }
      ]
    },
    {
      "id": "D_MIRA_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "المائدة ليست مكافأة للناجحين فقط.",
      "textEn": "The table isn't a reward reserved only for the victorious.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الطعام أحياناً يعيد لوناً لا اسماً.",
          "replyEn": "Sometimes a warm meal brings back a color rather than a name."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أترك أحداً يأكل وحيداً إن كان يريد الصحبة.",
          "replyEn": "I won't let anyone eat alone if they'd rather have company."
        }
      ]
    },
    {
      "id": "D_MIRA_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "الطعام أحياناً يعيد لوناً لا اسماً.",
      "textEn": "Sometimes a warm meal brings back a color rather than a name.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الطعام أحياناً يعيد لوناً لا اسماً.",
          "replyEn": "Sometimes a warm meal brings back a color rather than a name."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أترك أحداً يأكل وحيداً إن كان يريد الصحبة.",
          "replyEn": "I won't let anyone eat alone if they'd rather have company."
        }
      ]
    },
    {
      "id": "D_MIRA_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "المائدة ليست مكافأة للناجحين فقط.",
      "textEn": "The table isn't a reward reserved only for the victorious.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الطعام أحياناً يعيد لوناً لا اسماً.",
          "replyEn": "Sometimes a warm meal brings back a color rather than a name."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أترك أحداً يأكل وحيداً إن كان يريد الصحبة.",
          "replyEn": "I won't let anyone eat alone if they'd rather have company."
        }
      ]
    },
    {
      "id": "D_MIRA_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "لن أترك أحداً يأكل وحيداً إن كان يريد الصحبة.",
      "textEn": "I won't let anyone eat alone if they'd rather have company.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الطعام أحياناً يعيد لوناً لا اسماً.",
          "replyEn": "Sometimes a warm meal brings back a color rather than a name."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "لن أترك أحداً يأكل وحيداً إن كان يريد الصحبة.",
          "replyEn": "I won't let anyone eat alone if they'd rather have company."
        }
      ]
    },
    {
      "id": "D_MIRA_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "اجلس. لا أحتاج إلى معرفة قصتك كي أعرف أنك جائع.",
      "textEn": "Sit down. I don't need your life story to tell you're hungry.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الطعام أحياناً يعيد لوناً لا اسماً.",
          "replyEn": "Sometimes a warm meal brings back a color rather than a name."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أترك أحداً يأكل وحيداً إن كان يريد الصحبة.",
          "replyEn": "I won't let anyone eat alone if they'd rather have company."
        }
      ]
    },
    {
      "id": "D_MIRA_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "الطعام أحياناً يعيد لوناً لا اسماً.",
      "textEn": "Sometimes a warm meal brings back a color rather than a name.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الطعام أحياناً يعيد لوناً لا اسماً.",
          "replyEn": "Sometimes a warm meal brings back a color rather than a name."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "لن أترك أحداً يأكل وحيداً إن كان يريد الصحبة.",
          "replyEn": "I won't let anyone eat alone if they'd rather have company."
        }
      ]
    },
    {
      "id": "D_MIRA_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "لن أترك أحداً يأكل وحيداً إن كان يريد الصحبة.",
      "textEn": "I won't let anyone eat alone if they'd rather have company.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الطعام أحياناً يعيد لوناً لا اسماً.",
          "replyEn": "Sometimes a warm meal brings back a color rather than a name."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أترك أحداً يأكل وحيداً إن كان يريد الصحبة.",
          "replyEn": "I won't let anyone eat alone if they'd rather have company."
        }
      ]
    },
    {
      "id": "D_MIRA_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "لن أترك أحداً يأكل وحيداً إن كان يريد الصحبة.",
      "textEn": "I won't let anyone eat alone if they'd rather have company.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الطعام أحياناً يعيد لوناً لا اسماً.",
          "replyEn": "Sometimes a warm meal brings back a color rather than a name."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أترك أحداً يأكل وحيداً إن كان يريد الصحبة.",
          "replyEn": "I won't let anyone eat alone if they'd rather have company."
        }
      ]
    }
  ],
  "YAMEN": [
    {
      "id": "D_YAMEN_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "الأرض لا تشرح نفسها لمن يستعجل.",
      "textEn": "The land doesn't explain itself to those in a hurry.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الجذر الذي لا تراه قد يكون ما يمنع الأرض من الانهيار.",
          "replyEn": "The root you cannot see may be the very thing keeping the ground from collapsing."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "هذه الشجرة نجت من زمنين؛ لا تجعلها تخسر أمام فأسك.",
          "replyEn": "This tree survived two eras; don't let it fall to your axe."
        }
      ]
    },
    {
      "id": "D_YAMEN_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "لا تعامل الغابة كأنها لا تشعر.",
      "textEn": "Don't treat the forest as though it cannot feel.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الجذر الذي لا تراه قد يكون ما يمنع الأرض من الانهيار.",
          "replyEn": "The root you cannot see may be the very thing keeping the ground from collapsing."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "هذه الشجرة نجت من زمنين؛ لا تجعلها تخسر أمام فأسك.",
          "replyEn": "This tree survived two eras; don't let it fall to your axe."
        }
      ]
    },
    {
      "id": "D_YAMEN_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "لا تعامل الغابة كأنها لا تشعر.",
      "textEn": "Don't treat the forest as though it cannot feel.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الجذر الذي لا تراه قد يكون ما يمنع الأرض من الانهيار.",
          "replyEn": "The root you cannot see may be the very thing keeping the ground from collapsing."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "هذه الشجرة نجت من زمنين؛ لا تجعلها تخسر أمام فأسك.",
          "replyEn": "This tree survived two eras; don't let it fall to your axe."
        }
      ]
    },
    {
      "id": "D_YAMEN_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "الجذر الذي لا تراه قد يكون ما يمنع الأرض من الانهيار.",
      "textEn": "The root you cannot see may be the very thing keeping the ground from collapsing.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الجذر الذي لا تراه قد يكون ما يمنع الأرض من الانهيار.",
          "replyEn": "The root you cannot see may be the very thing keeping the ground from collapsing."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "هذه الشجرة نجت من زمنين؛ لا تجعلها تخسر أمام فأسك.",
          "replyEn": "This tree survived two eras; don't let it fall to your axe."
        }
      ]
    },
    {
      "id": "D_YAMEN_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "لا تعامل الغابة كأنها لا تشعر.",
      "textEn": "Don't treat the forest as though it cannot feel.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الجذر الذي لا تراه قد يكون ما يمنع الأرض من الانهيار.",
          "replyEn": "The root you cannot see may be the very thing keeping the ground from collapsing."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "هذه الشجرة نجت من زمنين؛ لا تجعلها تخسر أمام فأسك.",
          "replyEn": "This tree survived two eras; don't let it fall to your axe."
        }
      ]
    },
    {
      "id": "D_YAMEN_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "هذه الشجرة نجت من زمنين؛ لا تجعلها تخسر أمام فأسك.",
      "textEn": "This tree survived two eras; don't let it fall to your axe.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الجذر الذي لا تراه قد يكون ما يمنع الأرض من الانهيار.",
          "replyEn": "The root you cannot see may be the very thing keeping the ground from collapsing."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "هذه الشجرة نجت من زمنين؛ لا تجعلها تخسر أمام فأسك.",
          "replyEn": "This tree survived two eras; don't let it fall to your axe."
        }
      ]
    },
    {
      "id": "D_YAMEN_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "الأرض لا تشرح نفسها لمن يستعجل.",
      "textEn": "The land doesn't explain itself to those in a hurry.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الجذر الذي لا تراه قد يكون ما يمنع الأرض من الانهيار.",
          "replyEn": "The root you cannot see may be the very thing keeping the ground from collapsing."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "هذه الشجرة نجت من زمنين؛ لا تجعلها تخسر أمام فأسك.",
          "replyEn": "This tree survived two eras; don't let it fall to your axe."
        }
      ]
    },
    {
      "id": "D_YAMEN_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "الجذر الذي لا تراه قد يكون ما يمنع الأرض من الانهيار.",
      "textEn": "The root you cannot see may be the very thing keeping the ground from collapsing.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الجذر الذي لا تراه قد يكون ما يمنع الأرض من الانهيار.",
          "replyEn": "The root you cannot see may be the very thing keeping the ground from collapsing."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "هذه الشجرة نجت من زمنين؛ لا تجعلها تخسر أمام فأسك.",
          "replyEn": "This tree survived two eras; don't let it fall to your axe."
        }
      ]
    },
    {
      "id": "D_YAMEN_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "هذه الشجرة نجت من زمنين؛ لا تجعلها تخسر أمام فأسك.",
      "textEn": "This tree survived two eras; don't let it fall to your axe.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الجذر الذي لا تراه قد يكون ما يمنع الأرض من الانهيار.",
          "replyEn": "The root you cannot see may be the very thing keeping the ground from collapsing."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "هذه الشجرة نجت من زمنين؛ لا تجعلها تخسر أمام فأسك.",
          "replyEn": "This tree survived two eras; don't let it fall to your axe."
        }
      ]
    },
    {
      "id": "D_YAMEN_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "هذه الشجرة نجت من زمنين؛ لا تجعلها تخسر أمام فأسك.",
      "textEn": "This tree survived two eras; don't let it fall to your axe.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الجذر الذي لا تراه قد يكون ما يمنع الأرض من الانهيار.",
          "replyEn": "The root you cannot see may be the very thing keeping the ground from collapsing."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "هذه الشجرة نجت من زمنين؛ لا تجعلها تخسر أمام فأسك.",
          "replyEn": "This tree survived two eras; don't let it fall to your axe."
        }
      ]
    }
  ],
  "LIAN": [
    {
      "id": "D_LIAN_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "اكتب ما رأيته، لا ما تظن أن الناس يريدون قراءته.",
      "textEn": "Write what you witnessed, not what you think people want to read.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "وجدت توقيعاً لا يطابق صاحبه؛ هذه بداية سؤال.",
          "replyEn": "I found a signature that doesn't match its owner; that's where a question begins."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "انشر الحقيقة ومصدرها وحدودها معاً.",
          "replyEn": "Publish the truth together with its source and its limits."
        }
      ]
    },
    {
      "id": "D_LIAN_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "الذاكرة شهادة، لكنها ليست سجلاً كاملاً.",
      "textEn": "Memory is testimony, yet never the complete record.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "وجدت توقيعاً لا يطابق صاحبه؛ هذه بداية سؤال.",
          "replyEn": "I found a signature that doesn't match its owner; that's where a question begins."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "انشر الحقيقة ومصدرها وحدودها معاً.",
          "replyEn": "Publish the truth together with its source and its limits."
        }
      ]
    },
    {
      "id": "D_LIAN_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "الذاكرة شهادة، لكنها ليست سجلاً كاملاً.",
      "textEn": "Memory is testimony, yet never the complete record.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "وجدت توقيعاً لا يطابق صاحبه؛ هذه بداية سؤال.",
          "replyEn": "I found a signature that doesn't match its owner; that's where a question begins."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "انشر الحقيقة ومصدرها وحدودها معاً.",
          "replyEn": "Publish the truth together with its source and its limits."
        }
      ]
    },
    {
      "id": "D_LIAN_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "وجدت توقيعاً لا يطابق صاحبه؛ هذه بداية سؤال.",
      "textEn": "I found a signature that doesn't match its owner; that's where a question begins.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "وجدت توقيعاً لا يطابق صاحبه؛ هذه بداية سؤال.",
          "replyEn": "I found a signature that doesn't match its owner; that's where a question begins."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "انشر الحقيقة ومصدرها وحدودها معاً.",
          "replyEn": "Publish the truth together with its source and its limits."
        }
      ]
    },
    {
      "id": "D_LIAN_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "الذاكرة شهادة، لكنها ليست سجلاً كاملاً.",
      "textEn": "Memory is testimony, yet never the complete record.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "وجدت توقيعاً لا يطابق صاحبه؛ هذه بداية سؤال.",
          "replyEn": "I found a signature that doesn't match its owner; that's where a question begins."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "انشر الحقيقة ومصدرها وحدودها معاً.",
          "replyEn": "Publish the truth together with its source and its limits."
        }
      ]
    },
    {
      "id": "D_LIAN_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "انشر الحقيقة ومصدرها وحدودها معاً.",
      "textEn": "Publish the truth together with its source and its limits.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "وجدت توقيعاً لا يطابق صاحبه؛ هذه بداية سؤال.",
          "replyEn": "I found a signature that doesn't match its owner; that's where a question begins."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "انشر الحقيقة ومصدرها وحدودها معاً.",
          "replyEn": "Publish the truth together with its source and its limits."
        }
      ]
    },
    {
      "id": "D_LIAN_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "اكتب ما رأيته، لا ما تظن أن الناس يريدون قراءته.",
      "textEn": "Write what you witnessed, not what you think people want to read.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "وجدت توقيعاً لا يطابق صاحبه؛ هذه بداية سؤال.",
          "replyEn": "I found a signature that doesn't match its owner; that's where a question begins."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "انشر الحقيقة ومصدرها وحدودها معاً.",
          "replyEn": "Publish the truth together with its source and its limits."
        }
      ]
    },
    {
      "id": "D_LIAN_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "وجدت توقيعاً لا يطابق صاحبه؛ هذه بداية سؤال.",
      "textEn": "I found a signature that doesn't match its owner; that's where a question begins.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "وجدت توقيعاً لا يطابق صاحبه؛ هذه بداية سؤال.",
          "replyEn": "I found a signature that doesn't match its owner; that's where a question begins."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "انشر الحقيقة ومصدرها وحدودها معاً.",
          "replyEn": "Publish the truth together with its source and its limits."
        }
      ]
    },
    {
      "id": "D_LIAN_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "انشر الحقيقة ومصدرها وحدودها معاً.",
      "textEn": "Publish the truth together with its source and its limits.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "وجدت توقيعاً لا يطابق صاحبه؛ هذه بداية سؤال.",
          "replyEn": "I found a signature that doesn't match its owner; that's where a question begins."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "انشر الحقيقة ومصدرها وحدودها معاً.",
          "replyEn": "Publish the truth together with its source and its limits."
        }
      ]
    },
    {
      "id": "D_LIAN_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "انشر الحقيقة ومصدرها وحدودها معاً.",
      "textEn": "Publish the truth together with its source and its limits.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "وجدت توقيعاً لا يطابق صاحبه؛ هذه بداية سؤال.",
          "replyEn": "I found a signature that doesn't match its owner; that's where a question begins."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "انشر الحقيقة ومصدرها وحدودها معاً.",
          "replyEn": "Publish the truth together with its source and its limits."
        }
      ]
    }
  ],
  "SALEM": [
    {
      "id": "D_SALEM_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "اسمع الطنين؛ الآلة تخبرنا أين يؤلمها.",
      "textEn": "Listen to the hum; the machine is telling us where it hurts.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أعطني فرصة ثانية، لكن لا تتركني أختبر الفكرة وحدي.",
          "replyEn": "Give me a second chance, just don't leave me to test the idea alone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "الاختراع الجيد يجعل صاحبه مسؤولاً أكثر.",
          "replyEn": "A good invention makes its maker more accountable."
        }
      ]
    },
    {
      "id": "D_SALEM_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "لم أقصد فتح الصدع؛ قصدت فهم المفصل.",
      "textEn": "I never meant to open the Rift; I only meant to understand the hinge.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أعطني فرصة ثانية، لكن لا تتركني أختبر الفكرة وحدي.",
          "replyEn": "Give me a second chance, just don't leave me to test the idea alone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "الاختراع الجيد يجعل صاحبه مسؤولاً أكثر.",
          "replyEn": "A good invention makes its maker more accountable."
        }
      ]
    },
    {
      "id": "D_SALEM_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "لم أقصد فتح الصدع؛ قصدت فهم المفصل.",
      "textEn": "I never meant to open the Rift; I only meant to understand the hinge.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أعطني فرصة ثانية، لكن لا تتركني أختبر الفكرة وحدي.",
          "replyEn": "Give me a second chance, just don't leave me to test the idea alone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "الاختراع الجيد يجعل صاحبه مسؤولاً أكثر.",
          "replyEn": "A good invention makes its maker more accountable."
        }
      ]
    },
    {
      "id": "D_SALEM_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "أعطني فرصة ثانية، لكن لا تتركني أختبر الفكرة وحدي.",
      "textEn": "Give me a second chance, just don't leave me to test the idea alone.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أعطني فرصة ثانية، لكن لا تتركني أختبر الفكرة وحدي.",
          "replyEn": "Give me a second chance, just don't leave me to test the idea alone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "الاختراع الجيد يجعل صاحبه مسؤولاً أكثر.",
          "replyEn": "A good invention makes its maker more accountable."
        }
      ]
    },
    {
      "id": "D_SALEM_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "لم أقصد فتح الصدع؛ قصدت فهم المفصل.",
      "textEn": "I never meant to open the Rift; I only meant to understand the hinge.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أعطني فرصة ثانية، لكن لا تتركني أختبر الفكرة وحدي.",
          "replyEn": "Give me a second chance, just don't leave me to test the idea alone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "الاختراع الجيد يجعل صاحبه مسؤولاً أكثر.",
          "replyEn": "A good invention makes its maker more accountable."
        }
      ]
    },
    {
      "id": "D_SALEM_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "الاختراع الجيد يجعل صاحبه مسؤولاً أكثر.",
      "textEn": "A good invention makes its maker more accountable.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أعطني فرصة ثانية، لكن لا تتركني أختبر الفكرة وحدي.",
          "replyEn": "Give me a second chance, just don't leave me to test the idea alone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "الاختراع الجيد يجعل صاحبه مسؤولاً أكثر.",
          "replyEn": "A good invention makes its maker more accountable."
        }
      ]
    },
    {
      "id": "D_SALEM_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "اسمع الطنين؛ الآلة تخبرنا أين يؤلمها.",
      "textEn": "Listen to the hum; the machine is telling us where it hurts.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أعطني فرصة ثانية، لكن لا تتركني أختبر الفكرة وحدي.",
          "replyEn": "Give me a second chance, just don't leave me to test the idea alone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "الاختراع الجيد يجعل صاحبه مسؤولاً أكثر.",
          "replyEn": "A good invention makes its maker more accountable."
        }
      ]
    },
    {
      "id": "D_SALEM_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "أعطني فرصة ثانية، لكن لا تتركني أختبر الفكرة وحدي.",
      "textEn": "Give me a second chance, just don't leave me to test the idea alone.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أعطني فرصة ثانية، لكن لا تتركني أختبر الفكرة وحدي.",
          "replyEn": "Give me a second chance, just don't leave me to test the idea alone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "الاختراع الجيد يجعل صاحبه مسؤولاً أكثر.",
          "replyEn": "A good invention makes its maker more accountable."
        }
      ]
    },
    {
      "id": "D_SALEM_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "الاختراع الجيد يجعل صاحبه مسؤولاً أكثر.",
      "textEn": "A good invention makes its maker more accountable.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أعطني فرصة ثانية، لكن لا تتركني أختبر الفكرة وحدي.",
          "replyEn": "Give me a second chance, just don't leave me to test the idea alone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "الاختراع الجيد يجعل صاحبه مسؤولاً أكثر.",
          "replyEn": "A good invention makes its maker more accountable."
        }
      ]
    },
    {
      "id": "D_SALEM_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "الاختراع الجيد يجعل صاحبه مسؤولاً أكثر.",
      "textEn": "A good invention makes its maker more accountable.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أعطني فرصة ثانية، لكن لا تتركني أختبر الفكرة وحدي.",
          "replyEn": "Give me a second chance, just don't leave me to test the idea alone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "الاختراع الجيد يجعل صاحبه مسؤولاً أكثر.",
          "replyEn": "A good invention makes its maker more accountable."
        }
      ]
    }
  ],
  "KIAN": [
    {
      "id": "D_KIAN_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "تم رصد سؤال: لماذا يبتسم البشر عند فشل الخطة؟",
      "textEn": "Query logged: Why do humans smile when a plan fails?",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "يمكنني اختيار الممر الأيسر. أفضّل الممر الأيسر.",
          "replyEn": "I am capable of choosing the left corridor. I prefer the left corridor."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سجلت النكتة. لم أفهمها، لكنني أريد الاحتفاظ بها.",
          "replyEn": "Joke recorded. I did not understand it, yet I wish to keep it."
        }
      ]
    },
    {
      "id": "D_KIAN_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "لا أطلب إعادة الضبط؛ أطلب تفسير ما حدث لي.",
      "textEn": "I do not request a reset; I request an explanation of what happened to me.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "يمكنني اختيار الممر الأيسر. أفضّل الممر الأيسر.",
          "replyEn": "I am capable of choosing the left corridor. I prefer the left corridor."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سجلت النكتة. لم أفهمها، لكنني أريد الاحتفاظ بها.",
          "replyEn": "Joke recorded. I did not understand it, yet I wish to keep it."
        }
      ]
    },
    {
      "id": "D_KIAN_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "لا أطلب إعادة الضبط؛ أطلب تفسير ما حدث لي.",
      "textEn": "I do not request a reset; I request an explanation of what happened to me.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "يمكنني اختيار الممر الأيسر. أفضّل الممر الأيسر.",
          "replyEn": "I am capable of choosing the left corridor. I prefer the left corridor."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سجلت النكتة. لم أفهمها، لكنني أريد الاحتفاظ بها.",
          "replyEn": "Joke recorded. I did not understand it, yet I wish to keep it."
        }
      ]
    },
    {
      "id": "D_KIAN_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "يمكنني اختيار الممر الأيسر. أفضّل الممر الأيسر.",
      "textEn": "I am capable of choosing the left corridor. I prefer the left corridor.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "يمكنني اختيار الممر الأيسر. أفضّل الممر الأيسر.",
          "replyEn": "I am capable of choosing the left corridor. I prefer the left corridor."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سجلت النكتة. لم أفهمها، لكنني أريد الاحتفاظ بها.",
          "replyEn": "Joke recorded. I did not understand it, yet I wish to keep it."
        }
      ]
    },
    {
      "id": "D_KIAN_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "لا أطلب إعادة الضبط؛ أطلب تفسير ما حدث لي.",
      "textEn": "I do not request a reset; I request an explanation of what happened to me.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "يمكنني اختيار الممر الأيسر. أفضّل الممر الأيسر.",
          "replyEn": "I am capable of choosing the left corridor. I prefer the left corridor."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سجلت النكتة. لم أفهمها، لكنني أريد الاحتفاظ بها.",
          "replyEn": "Joke recorded. I did not understand it, yet I wish to keep it."
        }
      ]
    },
    {
      "id": "D_KIAN_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "سجلت النكتة. لم أفهمها، لكنني أريد الاحتفاظ بها.",
      "textEn": "Joke recorded. I did not understand it, yet I wish to keep it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "يمكنني اختيار الممر الأيسر. أفضّل الممر الأيسر.",
          "replyEn": "I am capable of choosing the left corridor. I prefer the left corridor."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "سجلت النكتة. لم أفهمها، لكنني أريد الاحتفاظ بها.",
          "replyEn": "Joke recorded. I did not understand it, yet I wish to keep it."
        }
      ]
    },
    {
      "id": "D_KIAN_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "تم رصد سؤال: لماذا يبتسم البشر عند فشل الخطة؟",
      "textEn": "Query logged: Why do humans smile when a plan fails?",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "يمكنني اختيار الممر الأيسر. أفضّل الممر الأيسر.",
          "replyEn": "I am capable of choosing the left corridor. I prefer the left corridor."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سجلت النكتة. لم أفهمها، لكنني أريد الاحتفاظ بها.",
          "replyEn": "Joke recorded. I did not understand it, yet I wish to keep it."
        }
      ]
    },
    {
      "id": "D_KIAN_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "يمكنني اختيار الممر الأيسر. أفضّل الممر الأيسر.",
      "textEn": "I am capable of choosing the left corridor. I prefer the left corridor.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "يمكنني اختيار الممر الأيسر. أفضّل الممر الأيسر.",
          "replyEn": "I am capable of choosing the left corridor. I prefer the left corridor."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "سجلت النكتة. لم أفهمها، لكنني أريد الاحتفاظ بها.",
          "replyEn": "Joke recorded. I did not understand it, yet I wish to keep it."
        }
      ]
    },
    {
      "id": "D_KIAN_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "سجلت النكتة. لم أفهمها، لكنني أريد الاحتفاظ بها.",
      "textEn": "Joke recorded. I did not understand it, yet I wish to keep it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "يمكنني اختيار الممر الأيسر. أفضّل الممر الأيسر.",
          "replyEn": "I am capable of choosing the left corridor. I prefer the left corridor."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سجلت النكتة. لم أفهمها، لكنني أريد الاحتفاظ بها.",
          "replyEn": "Joke recorded. I did not understand it, yet I wish to keep it."
        }
      ]
    },
    {
      "id": "D_KIAN_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "سجلت النكتة. لم أفهمها، لكنني أريد الاحتفاظ بها.",
      "textEn": "Joke recorded. I did not understand it, yet I wish to keep it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "يمكنني اختيار الممر الأيسر. أفضّل الممر الأيسر.",
          "replyEn": "I am capable of choosing the left corridor. I prefer the left corridor."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سجلت النكتة. لم أفهمها، لكنني أريد الاحتفاظ بها.",
          "replyEn": "Joke recorded. I did not understand it, yet I wish to keep it."
        }
      ]
    }
  ],
  "ILEN": [
    {
      "id": "D_ILEN_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "البذرة لا تسأل كم بقي من الوقت؛ تسأل إن كان لها مكان.",
      "textEn": "A seed doesn't ask how much time remains; it asks if it has a place.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "هذه التربة لا تشبه موطني، لكنها قد تصبح موطناً.",
          "replyEn": "This soil doesn't resemble my home, yet it could become one."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ بذرة لا لتملكها، بل لتتذكر أنها تنمو.",
          "replyEn": "I'll keep a seed—not to own it, but to remember it grows."
        }
      ]
    },
    {
      "id": "D_ILEN_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "لا تقتلع النبتة لتحميها من الريح؛ ابنِ لها ما يسندها.",
      "textEn": "Don't uproot a sprout to shelter it from the wind; build something to brace it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "هذه التربة لا تشبه موطني، لكنها قد تصبح موطناً.",
          "replyEn": "This soil doesn't resemble my home, yet it could become one."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ بذرة لا لتملكها، بل لتتذكر أنها تنمو.",
          "replyEn": "I'll keep a seed—not to own it, but to remember it grows."
        }
      ]
    },
    {
      "id": "D_ILEN_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "لا تقتلع النبتة لتحميها من الريح؛ ابنِ لها ما يسندها.",
      "textEn": "Don't uproot a sprout to shelter it from the wind; build something to brace it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "هذه التربة لا تشبه موطني، لكنها قد تصبح موطناً.",
          "replyEn": "This soil doesn't resemble my home, yet it could become one."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ بذرة لا لتملكها، بل لتتذكر أنها تنمو.",
          "replyEn": "I'll keep a seed—not to own it, but to remember it grows."
        }
      ]
    },
    {
      "id": "D_ILEN_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "هذه التربة لا تشبه موطني، لكنها قد تصبح موطناً.",
      "textEn": "This soil doesn't resemble my home, yet it could become one.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "هذه التربة لا تشبه موطني، لكنها قد تصبح موطناً.",
          "replyEn": "This soil doesn't resemble my home, yet it could become one."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ بذرة لا لتملكها، بل لتتذكر أنها تنمو.",
          "replyEn": "I'll keep a seed—not to own it, but to remember it grows."
        }
      ]
    },
    {
      "id": "D_ILEN_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "لا تقتلع النبتة لتحميها من الريح؛ ابنِ لها ما يسندها.",
      "textEn": "Don't uproot a sprout to shelter it from the wind; build something to brace it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "هذه التربة لا تشبه موطني، لكنها قد تصبح موطناً.",
          "replyEn": "This soil doesn't resemble my home, yet it could become one."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ بذرة لا لتملكها، بل لتتذكر أنها تنمو.",
          "replyEn": "I'll keep a seed—not to own it, but to remember it grows."
        }
      ]
    },
    {
      "id": "D_ILEN_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "سأحفظ بذرة لا لتملكها، بل لتتذكر أنها تنمو.",
      "textEn": "I'll keep a seed—not to own it, but to remember it grows.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "هذه التربة لا تشبه موطني، لكنها قد تصبح موطناً.",
          "replyEn": "This soil doesn't resemble my home, yet it could become one."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "سأحفظ بذرة لا لتملكها، بل لتتذكر أنها تنمو.",
          "replyEn": "I'll keep a seed—not to own it, but to remember it grows."
        }
      ]
    },
    {
      "id": "D_ILEN_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "البذرة لا تسأل كم بقي من الوقت؛ تسأل إن كان لها مكان.",
      "textEn": "A seed doesn't ask how much time remains; it asks if it has a place.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "هذه التربة لا تشبه موطني، لكنها قد تصبح موطناً.",
          "replyEn": "This soil doesn't resemble my home, yet it could become one."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ بذرة لا لتملكها، بل لتتذكر أنها تنمو.",
          "replyEn": "I'll keep a seed—not to own it, but to remember it grows."
        }
      ]
    },
    {
      "id": "D_ILEN_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "هذه التربة لا تشبه موطني، لكنها قد تصبح موطناً.",
      "textEn": "This soil doesn't resemble my home, yet it could become one.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "هذه التربة لا تشبه موطني، لكنها قد تصبح موطناً.",
          "replyEn": "This soil doesn't resemble my home, yet it could become one."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "سأحفظ بذرة لا لتملكها، بل لتتذكر أنها تنمو.",
          "replyEn": "I'll keep a seed—not to own it, but to remember it grows."
        }
      ]
    },
    {
      "id": "D_ILEN_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "سأحفظ بذرة لا لتملكها، بل لتتذكر أنها تنمو.",
      "textEn": "I'll keep a seed—not to own it, but to remember it grows.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "هذه التربة لا تشبه موطني، لكنها قد تصبح موطناً.",
          "replyEn": "This soil doesn't resemble my home, yet it could become one."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ بذرة لا لتملكها، بل لتتذكر أنها تنمو.",
          "replyEn": "I'll keep a seed—not to own it, but to remember it grows."
        }
      ]
    },
    {
      "id": "D_ILEN_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "سأحفظ بذرة لا لتملكها، بل لتتذكر أنها تنمو.",
      "textEn": "I'll keep a seed—not to own it, but to remember it grows.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "هذه التربة لا تشبه موطني، لكنها قد تصبح موطناً.",
          "replyEn": "This soil doesn't resemble my home, yet it could become one."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "سأحفظ بذرة لا لتملكها، بل لتتذكر أنها تنمو.",
          "replyEn": "I'll keep a seed—not to own it, but to remember it grows."
        }
      ]
    }
  ],
  "MASKED": [
    {
      "id": "D_MASKED_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "التعليمات واضحة. الدخول غير مسموح.",
      "textEn": "Orders are clear. Entry is not permitted.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أرني الدليل وسأراجع الأمر. لن أعد بما لا أستطيع.",
          "replyEn": "Show me the evidence and I'll review it. I won't promise what I can't keep."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "كنت أحرس النظام من أسئلة الناس، لا الناس من الخطر فقط.",
          "replyEn": "I was guarding the order from people's questions—not just guarding people from danger."
        }
      ]
    },
    {
      "id": "D_MASKED_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "الخطر لا ينتظر اكتمال التحقيق.",
      "textEn": "Danger does not wait for an investigation to conclude.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أرني الدليل وسأراجع الأمر. لن أعد بما لا أستطيع.",
          "replyEn": "Show me the evidence and I'll review it. I won't promise what I can't keep."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "كنت أحرس النظام من أسئلة الناس، لا الناس من الخطر فقط.",
          "replyEn": "I was guarding the order from people's questions—not just guarding people from danger."
        }
      ]
    },
    {
      "id": "D_MASKED_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "الخطر لا ينتظر اكتمال التحقيق.",
      "textEn": "Danger does not wait for an investigation to conclude.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أرني الدليل وسأراجع الأمر. لن أعد بما لا أستطيع.",
          "replyEn": "Show me the evidence and I'll review it. I won't promise what I can't keep."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "كنت أحرس النظام من أسئلة الناس، لا الناس من الخطر فقط.",
          "replyEn": "I was guarding the order from people's questions—not just guarding people from danger."
        }
      ]
    },
    {
      "id": "D_MASKED_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "أرني الدليل وسأراجع الأمر. لن أعد بما لا أستطيع.",
      "textEn": "Show me the evidence and I'll review it. I won't promise what I can't keep.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أرني الدليل وسأراجع الأمر. لن أعد بما لا أستطيع.",
          "replyEn": "Show me the evidence and I'll review it. I won't promise what I can't keep."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "كنت أحرس النظام من أسئلة الناس، لا الناس من الخطر فقط.",
          "replyEn": "I was guarding the order from people's questions—not just guarding people from danger."
        }
      ]
    },
    {
      "id": "D_MASKED_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "الخطر لا ينتظر اكتمال التحقيق.",
      "textEn": "Danger does not wait for an investigation to conclude.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أرني الدليل وسأراجع الأمر. لن أعد بما لا أستطيع.",
          "replyEn": "Show me the evidence and I'll review it. I won't promise what I can't keep."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "كنت أحرس النظام من أسئلة الناس، لا الناس من الخطر فقط.",
          "replyEn": "I was guarding the order from people's questions—not just guarding people from danger."
        }
      ]
    },
    {
      "id": "D_MASKED_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "كنت أحرس النظام من أسئلة الناس، لا الناس من الخطر فقط.",
      "textEn": "I was guarding the order from people's questions—not just guarding people from danger.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أرني الدليل وسأراجع الأمر. لن أعد بما لا أستطيع.",
          "replyEn": "Show me the evidence and I'll review it. I won't promise what I can't keep."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "كنت أحرس النظام من أسئلة الناس، لا الناس من الخطر فقط.",
          "replyEn": "I was guarding the order from people's questions—not just guarding people from danger."
        }
      ]
    },
    {
      "id": "D_MASKED_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "التعليمات واضحة. الدخول غير مسموح.",
      "textEn": "Orders are clear. Entry is not permitted.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أرني الدليل وسأراجع الأمر. لن أعد بما لا أستطيع.",
          "replyEn": "Show me the evidence and I'll review it. I won't promise what I can't keep."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "كنت أحرس النظام من أسئلة الناس، لا الناس من الخطر فقط.",
          "replyEn": "I was guarding the order from people's questions—not just guarding people from danger."
        }
      ]
    },
    {
      "id": "D_MASKED_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "أرني الدليل وسأراجع الأمر. لن أعد بما لا أستطيع.",
      "textEn": "Show me the evidence and I'll review it. I won't promise what I can't keep.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أرني الدليل وسأراجع الأمر. لن أعد بما لا أستطيع.",
          "replyEn": "Show me the evidence and I'll review it. I won't promise what I can't keep."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "كنت أحرس النظام من أسئلة الناس، لا الناس من الخطر فقط.",
          "replyEn": "I was guarding the order from people's questions—not just guarding people from danger."
        }
      ]
    },
    {
      "id": "D_MASKED_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "كنت أحرس النظام من أسئلة الناس، لا الناس من الخطر فقط.",
      "textEn": "I was guarding the order from people's questions—not just guarding people from danger.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أرني الدليل وسأراجع الأمر. لن أعد بما لا أستطيع.",
          "replyEn": "Show me the evidence and I'll review it. I won't promise what I can't keep."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "كنت أحرس النظام من أسئلة الناس، لا الناس من الخطر فقط.",
          "replyEn": "I was guarding the order from people's questions—not just guarding people from danger."
        }
      ]
    },
    {
      "id": "D_MASKED_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "كنت أحرس النظام من أسئلة الناس، لا الناس من الخطر فقط.",
      "textEn": "I was guarding the order from people's questions—not just guarding people from danger.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أرني الدليل وسأراجع الأمر. لن أعد بما لا أستطيع.",
          "replyEn": "Show me the evidence and I'll review it. I won't promise what I can't keep."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "كنت أحرس النظام من أسئلة الناس، لا الناس من الخطر فقط.",
          "replyEn": "I was guarding the order from people's questions—not just guarding people from danger."
        }
      ]
    }
  ],
  "FAHR": [
    {
      "id": "D_FAHR_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "كل مدينة تحتاج إلى ثمن كي تستمر. السؤال من يدفعه.",
      "textEn": "Every city demands a price to endure. The only question is who pays it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "البديل قد يكون أسوأ، لكن هذا لا يجعل اختياري بريئاً.",
          "replyEn": "The alternative might be worse, yet that doesn't make my choice innocent."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حاسبني أمام الناس وبالسجلات كاملة.",
          "replyEn": "Hold me accountable before the people, with every record open."
        }
      ]
    },
    {
      "id": "D_FAHR_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "أنت تسميه ظلماً؛ أنا أسميه ترتيباً للأولويات.",
      "textEn": "You call it injustice; I call it setting priorities.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "البديل قد يكون أسوأ، لكن هذا لا يجعل اختياري بريئاً.",
          "replyEn": "The alternative might be worse, yet that doesn't make my choice innocent."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حاسبني أمام الناس وبالسجلات كاملة.",
          "replyEn": "Hold me accountable before the people, with every record open."
        }
      ]
    },
    {
      "id": "D_FAHR_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "أنت تسميه ظلماً؛ أنا أسميه ترتيباً للأولويات.",
      "textEn": "You call it injustice; I call it setting priorities.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "البديل قد يكون أسوأ، لكن هذا لا يجعل اختياري بريئاً.",
          "replyEn": "The alternative might be worse, yet that doesn't make my choice innocent."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حاسبني أمام الناس وبالسجلات كاملة.",
          "replyEn": "Hold me accountable before the people, with every record open."
        }
      ]
    },
    {
      "id": "D_FAHR_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "البديل قد يكون أسوأ، لكن هذا لا يجعل اختياري بريئاً.",
      "textEn": "The alternative might be worse, yet that doesn't make my choice innocent.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "البديل قد يكون أسوأ، لكن هذا لا يجعل اختياري بريئاً.",
          "replyEn": "The alternative might be worse, yet that doesn't make my choice innocent."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حاسبني أمام الناس وبالسجلات كاملة.",
          "replyEn": "Hold me accountable before the people, with every record open."
        }
      ]
    },
    {
      "id": "D_FAHR_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "أنت تسميه ظلماً؛ أنا أسميه ترتيباً للأولويات.",
      "textEn": "You call it injustice; I call it setting priorities.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "البديل قد يكون أسوأ، لكن هذا لا يجعل اختياري بريئاً.",
          "replyEn": "The alternative might be worse, yet that doesn't make my choice innocent."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حاسبني أمام الناس وبالسجلات كاملة.",
          "replyEn": "Hold me accountable before the people, with every record open."
        }
      ]
    },
    {
      "id": "D_FAHR_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "حاسبني أمام الناس وبالسجلات كاملة.",
      "textEn": "Hold me accountable before the people, with every record open.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "البديل قد يكون أسوأ، لكن هذا لا يجعل اختياري بريئاً.",
          "replyEn": "The alternative might be worse, yet that doesn't make my choice innocent."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "حاسبني أمام الناس وبالسجلات كاملة.",
          "replyEn": "Hold me accountable before the people, with every record open."
        }
      ]
    },
    {
      "id": "D_FAHR_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "كل مدينة تحتاج إلى ثمن كي تستمر. السؤال من يدفعه.",
      "textEn": "Every city demands a price to endure. The only question is who pays it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "البديل قد يكون أسوأ، لكن هذا لا يجعل اختياري بريئاً.",
          "replyEn": "The alternative might be worse, yet that doesn't make my choice innocent."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حاسبني أمام الناس وبالسجلات كاملة.",
          "replyEn": "Hold me accountable before the people, with every record open."
        }
      ]
    },
    {
      "id": "D_FAHR_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "البديل قد يكون أسوأ، لكن هذا لا يجعل اختياري بريئاً.",
      "textEn": "The alternative might be worse, yet that doesn't make my choice innocent.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "البديل قد يكون أسوأ، لكن هذا لا يجعل اختياري بريئاً.",
          "replyEn": "The alternative might be worse, yet that doesn't make my choice innocent."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "حاسبني أمام الناس وبالسجلات كاملة.",
          "replyEn": "Hold me accountable before the people, with every record open."
        }
      ]
    },
    {
      "id": "D_FAHR_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "حاسبني أمام الناس وبالسجلات كاملة.",
      "textEn": "Hold me accountable before the people, with every record open.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "البديل قد يكون أسوأ، لكن هذا لا يجعل اختياري بريئاً.",
          "replyEn": "The alternative might be worse, yet that doesn't make my choice innocent."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حاسبني أمام الناس وبالسجلات كاملة.",
          "replyEn": "Hold me accountable before the people, with every record open."
        }
      ]
    },
    {
      "id": "D_FAHR_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "حاسبني أمام الناس وبالسجلات كاملة.",
      "textEn": "Hold me accountable before the people, with every record open.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "البديل قد يكون أسوأ، لكن هذا لا يجعل اختياري بريئاً.",
          "replyEn": "The alternative might be worse, yet that doesn't make my choice innocent."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حاسبني أمام الناس وبالسجلات كاملة.",
          "replyEn": "Hold me accountable before the people, with every record open."
        }
      ]
    }
  ],
  "YARA": [
    {
      "id": "D_YARA_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "الماء يحتفظ بالصوت، لكنه لا يملك حق حبسه.",
      "textEn": "Water keeps a voice, yet holds no right to imprison it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أسمع الجذر قبل أن أرى الشجرة.",
          "replyEn": "I hear the root long before I see the tree."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حين تترك شيئاً يرحل، لا يعني أنك نسيته.",
          "replyEn": "Letting something go doesn't mean you forgot it."
        }
      ]
    },
    {
      "id": "D_YARA_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "لا تلمس الذكرى بعنف؛ صاحبها ما زال يتعلم وداعها.",
      "textEn": "Don't touch a memory harshly; its owner is still learning how to say goodbye.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أسمع الجذر قبل أن أرى الشجرة.",
          "replyEn": "I hear the root long before I see the tree."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حين تترك شيئاً يرحل، لا يعني أنك نسيته.",
          "replyEn": "Letting something go doesn't mean you forgot it."
        }
      ]
    },
    {
      "id": "D_YARA_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "لا تلمس الذكرى بعنف؛ صاحبها ما زال يتعلم وداعها.",
      "textEn": "Don't touch a memory harshly; its owner is still learning how to say goodbye.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أسمع الجذر قبل أن أرى الشجرة.",
          "replyEn": "I hear the root long before I see the tree."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حين تترك شيئاً يرحل، لا يعني أنك نسيته.",
          "replyEn": "Letting something go doesn't mean you forgot it."
        }
      ]
    },
    {
      "id": "D_YARA_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "أسمع الجذر قبل أن أرى الشجرة.",
      "textEn": "I hear the root long before I see the tree.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أسمع الجذر قبل أن أرى الشجرة.",
          "replyEn": "I hear the root long before I see the tree."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حين تترك شيئاً يرحل، لا يعني أنك نسيته.",
          "replyEn": "Letting something go doesn't mean you forgot it."
        }
      ]
    },
    {
      "id": "D_YARA_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "لا تلمس الذكرى بعنف؛ صاحبها ما زال يتعلم وداعها.",
      "textEn": "Don't touch a memory harshly; its owner is still learning how to say goodbye.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أسمع الجذر قبل أن أرى الشجرة.",
          "replyEn": "I hear the root long before I see the tree."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حين تترك شيئاً يرحل، لا يعني أنك نسيته.",
          "replyEn": "Letting something go doesn't mean you forgot it."
        }
      ]
    },
    {
      "id": "D_YARA_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "حين تترك شيئاً يرحل، لا يعني أنك نسيته.",
      "textEn": "Letting something go doesn't mean you forgot it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أسمع الجذر قبل أن أرى الشجرة.",
          "replyEn": "I hear the root long before I see the tree."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "حين تترك شيئاً يرحل، لا يعني أنك نسيته.",
          "replyEn": "Letting something go doesn't mean you forgot it."
        }
      ]
    },
    {
      "id": "D_YARA_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "الماء يحتفظ بالصوت، لكنه لا يملك حق حبسه.",
      "textEn": "Water keeps a voice, yet holds no right to imprison it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أسمع الجذر قبل أن أرى الشجرة.",
          "replyEn": "I hear the root long before I see the tree."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حين تترك شيئاً يرحل، لا يعني أنك نسيته.",
          "replyEn": "Letting something go doesn't mean you forgot it."
        }
      ]
    },
    {
      "id": "D_YARA_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "أسمع الجذر قبل أن أرى الشجرة.",
      "textEn": "I hear the root long before I see the tree.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أسمع الجذر قبل أن أرى الشجرة.",
          "replyEn": "I hear the root long before I see the tree."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "حين تترك شيئاً يرحل، لا يعني أنك نسيته.",
          "replyEn": "Letting something go doesn't mean you forgot it."
        }
      ]
    },
    {
      "id": "D_YARA_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "حين تترك شيئاً يرحل، لا يعني أنك نسيته.",
      "textEn": "Letting something go doesn't mean you forgot it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أسمع الجذر قبل أن أرى الشجرة.",
          "replyEn": "I hear the root long before I see the tree."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حين تترك شيئاً يرحل، لا يعني أنك نسيته.",
          "replyEn": "Letting something go doesn't mean you forgot it."
        }
      ]
    },
    {
      "id": "D_YARA_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "حين تترك شيئاً يرحل، لا يعني أنك نسيته.",
      "textEn": "Letting something go doesn't mean you forgot it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أسمع الجذر قبل أن أرى الشجرة.",
          "replyEn": "I hear the root long before I see the tree."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "حين تترك شيئاً يرحل، لا يعني أنك نسيته.",
          "replyEn": "Letting something go doesn't mean you forgot it."
        }
      ]
    }
  ],
  "NIBRAS": [
    {
      "id": "D_NIBRAS_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "هل يكبر الناس لأن الأيام تمشي أم لأنهم يقررون؟",
      "textEn": "Do people grow up because the days pass, or because they decide to?",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "هل تحتفظ لي بمكاني إذا عدت متأخراً؟",
          "replyEn": "Will you save my seat if I come back late?"
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "اليوم تذكرت أنني كنت سعيداً قبل أن أخاف.",
          "replyEn": "Today I remembered I was happy before I learned to be afraid."
        }
      ]
    },
    {
      "id": "D_NIBRAS_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "أريد أن أرى غداً حتى لو كنت خائفاً.",
      "textEn": "I want to see tomorrow, even if I'm scared.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "هل تحتفظ لي بمكاني إذا عدت متأخراً؟",
          "replyEn": "Will you save my seat if I come back late?"
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "اليوم تذكرت أنني كنت سعيداً قبل أن أخاف.",
          "replyEn": "Today I remembered I was happy before I learned to be afraid."
        }
      ]
    },
    {
      "id": "D_NIBRAS_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "أريد أن أرى غداً حتى لو كنت خائفاً.",
      "textEn": "I want to see tomorrow, even if I'm scared.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "هل تحتفظ لي بمكاني إذا عدت متأخراً؟",
          "replyEn": "Will you save my seat if I come back late?"
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "اليوم تذكرت أنني كنت سعيداً قبل أن أخاف.",
          "replyEn": "Today I remembered I was happy before I learned to be afraid."
        }
      ]
    },
    {
      "id": "D_NIBRAS_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "هل تحتفظ لي بمكاني إذا عدت متأخراً؟",
      "textEn": "Will you save my seat if I come back late?",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "هل تحتفظ لي بمكاني إذا عدت متأخراً؟",
          "replyEn": "Will you save my seat if I come back late?"
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "اليوم تذكرت أنني كنت سعيداً قبل أن أخاف.",
          "replyEn": "Today I remembered I was happy before I learned to be afraid."
        }
      ]
    },
    {
      "id": "D_NIBRAS_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "أريد أن أرى غداً حتى لو كنت خائفاً.",
      "textEn": "I want to see tomorrow, even if I'm scared.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "هل تحتفظ لي بمكاني إذا عدت متأخراً؟",
          "replyEn": "Will you save my seat if I come back late?"
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "اليوم تذكرت أنني كنت سعيداً قبل أن أخاف.",
          "replyEn": "Today I remembered I was happy before I learned to be afraid."
        }
      ]
    },
    {
      "id": "D_NIBRAS_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "اليوم تذكرت أنني كنت سعيداً قبل أن أخاف.",
      "textEn": "Today I remembered I was happy before I learned to be afraid.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "هل تحتفظ لي بمكاني إذا عدت متأخراً؟",
          "replyEn": "Will you save my seat if I come back late?"
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "اليوم تذكرت أنني كنت سعيداً قبل أن أخاف.",
          "replyEn": "Today I remembered I was happy before I learned to be afraid."
        }
      ]
    },
    {
      "id": "D_NIBRAS_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "هل يكبر الناس لأن الأيام تمشي أم لأنهم يقررون؟",
      "textEn": "Do people grow up because the days pass, or because they decide to?",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "هل تحتفظ لي بمكاني إذا عدت متأخراً؟",
          "replyEn": "Will you save my seat if I come back late?"
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "اليوم تذكرت أنني كنت سعيداً قبل أن أخاف.",
          "replyEn": "Today I remembered I was happy before I learned to be afraid."
        }
      ]
    },
    {
      "id": "D_NIBRAS_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "هل تحتفظ لي بمكاني إذا عدت متأخراً؟",
      "textEn": "Will you save my seat if I come back late?",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "هل تحتفظ لي بمكاني إذا عدت متأخراً؟",
          "replyEn": "Will you save my seat if I come back late?"
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "اليوم تذكرت أنني كنت سعيداً قبل أن أخاف.",
          "replyEn": "Today I remembered I was happy before I learned to be afraid."
        }
      ]
    },
    {
      "id": "D_NIBRAS_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "اليوم تذكرت أنني كنت سعيداً قبل أن أخاف.",
      "textEn": "Today I remembered I was happy before I learned to be afraid.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "هل تحتفظ لي بمكاني إذا عدت متأخراً؟",
          "replyEn": "Will you save my seat if I come back late?"
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "اليوم تذكرت أنني كنت سعيداً قبل أن أخاف.",
          "replyEn": "Today I remembered I was happy before I learned to be afraid."
        }
      ]
    },
    {
      "id": "D_NIBRAS_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "اليوم تذكرت أنني كنت سعيداً قبل أن أخاف.",
      "textEn": "Today I remembered I was happy before I learned to be afraid.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "هل تحتفظ لي بمكاني إذا عدت متأخراً؟",
          "replyEn": "Will you save my seat if I come back late?"
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "اليوم تذكرت أنني كنت سعيداً قبل أن أخاف.",
          "replyEn": "Today I remembered I was happy before I learned to be afraid."
        }
      ]
    }
  ],
  "ELYARA": [
    {
      "id": "D_ELYARA_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "أردت يوماً آخر، ثم نسيت أن الأيام لا تُحبس.",
      "textEn": "I wanted just one more day, and forgot that days cannot be caged.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الحماية التي تمنع الحياة ليست حماية.",
          "replyEn": "Protection that stops life from living isn't protection at all."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب البراءة؛ أطلب أن تُسمع الحقيقة كاملة.",
          "replyEn": "I won't ask for innocence; I ask that the whole truth be heard."
        }
      ]
    },
    {
      "id": "D_ELYARA_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "لم أكن أريد أن أحكم العالم؛ كنت أخشى فقد ابنتي.",
      "textEn": "I never wanted to rule the world; I was terrified of losing my daughter.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الحماية التي تمنع الحياة ليست حماية.",
          "replyEn": "Protection that stops life from living isn't protection at all."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب البراءة؛ أطلب أن تُسمع الحقيقة كاملة.",
          "replyEn": "I won't ask for innocence; I ask that the whole truth be heard."
        }
      ]
    },
    {
      "id": "D_ELYARA_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "لم أكن أريد أن أحكم العالم؛ كنت أخشى فقد ابنتي.",
      "textEn": "I never wanted to rule the world; I was terrified of losing my daughter.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الحماية التي تمنع الحياة ليست حماية.",
          "replyEn": "Protection that stops life from living isn't protection at all."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب البراءة؛ أطلب أن تُسمع الحقيقة كاملة.",
          "replyEn": "I won't ask for innocence; I ask that the whole truth be heard."
        }
      ]
    },
    {
      "id": "D_ELYARA_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "الحماية التي تمنع الحياة ليست حماية.",
      "textEn": "Protection that stops life from living isn't protection at all.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الحماية التي تمنع الحياة ليست حماية.",
          "replyEn": "Protection that stops life from living isn't protection at all."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب البراءة؛ أطلب أن تُسمع الحقيقة كاملة.",
          "replyEn": "I won't ask for innocence; I ask that the whole truth be heard."
        }
      ]
    },
    {
      "id": "D_ELYARA_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "لم أكن أريد أن أحكم العالم؛ كنت أخشى فقد ابنتي.",
      "textEn": "I never wanted to rule the world; I was terrified of losing my daughter.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الحماية التي تمنع الحياة ليست حماية.",
          "replyEn": "Protection that stops life from living isn't protection at all."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب البراءة؛ أطلب أن تُسمع الحقيقة كاملة.",
          "replyEn": "I won't ask for innocence; I ask that the whole truth be heard."
        }
      ]
    },
    {
      "id": "D_ELYARA_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "لن أطلب البراءة؛ أطلب أن تُسمع الحقيقة كاملة.",
      "textEn": "I won't ask for innocence; I ask that the whole truth be heard.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الحماية التي تمنع الحياة ليست حماية.",
          "replyEn": "Protection that stops life from living isn't protection at all."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "لن أطلب البراءة؛ أطلب أن تُسمع الحقيقة كاملة.",
          "replyEn": "I won't ask for innocence; I ask that the whole truth be heard."
        }
      ]
    },
    {
      "id": "D_ELYARA_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "أردت يوماً آخر، ثم نسيت أن الأيام لا تُحبس.",
      "textEn": "I wanted just one more day, and forgot that days cannot be caged.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الحماية التي تمنع الحياة ليست حماية.",
          "replyEn": "Protection that stops life from living isn't protection at all."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب البراءة؛ أطلب أن تُسمع الحقيقة كاملة.",
          "replyEn": "I won't ask for innocence; I ask that the whole truth be heard."
        }
      ]
    },
    {
      "id": "D_ELYARA_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "الحماية التي تمنع الحياة ليست حماية.",
      "textEn": "Protection that stops life from living isn't protection at all.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الحماية التي تمنع الحياة ليست حماية.",
          "replyEn": "Protection that stops life from living isn't protection at all."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "لن أطلب البراءة؛ أطلب أن تُسمع الحقيقة كاملة.",
          "replyEn": "I won't ask for innocence; I ask that the whole truth be heard."
        }
      ]
    },
    {
      "id": "D_ELYARA_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "لن أطلب البراءة؛ أطلب أن تُسمع الحقيقة كاملة.",
      "textEn": "I won't ask for innocence; I ask that the whole truth be heard.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "الحماية التي تمنع الحياة ليست حماية.",
          "replyEn": "Protection that stops life from living isn't protection at all."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب البراءة؛ أطلب أن تُسمع الحقيقة كاملة.",
          "replyEn": "I won't ask for innocence; I ask that the whole truth be heard."
        }
      ]
    },
    {
      "id": "D_ELYARA_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "لن أطلب البراءة؛ أطلب أن تُسمع الحقيقة كاملة.",
      "textEn": "I won't ask for innocence; I ask that the whole truth be heard.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "الحماية التي تمنع الحياة ليست حماية.",
          "replyEn": "Protection that stops life from living isn't protection at all."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لن أطلب البراءة؛ أطلب أن تُسمع الحقيقة كاملة.",
          "replyEn": "I won't ask for innocence; I ask that the whole truth be heard."
        }
      ]
    }
  ],
  "ECHO": [
    {
      "id": "D_ECHO_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "لا تفتحوا الباب. خلفه فراق وخطأ وموت.",
      "textEn": "Do not open the door. Beyond it lie parting, error, and loss.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "إذا مضى الزمن فسيفقدون من يحبون.",
          "replyEn": "If time moves forward, they will lose everyone they love."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لا أعرف كيف أتركهم؛ لم أتعلم سوى المنع.",
          "replyEn": "I don't know how to let them go; I was only taught how to stop them."
        }
      ]
    },
    {
      "id": "D_ECHO_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "أمرتني إليارا أن أحميهم.",
      "textEn": "Elyara commanded me to protect them.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "إذا مضى الزمن فسيفقدون من يحبون.",
          "replyEn": "If time moves forward, they will lose everyone they love."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لا أعرف كيف أتركهم؛ لم أتعلم سوى المنع.",
          "replyEn": "I don't know how to let them go; I was only taught how to stop them."
        }
      ]
    },
    {
      "id": "D_ECHO_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "أمرتني إليارا أن أحميهم.",
      "textEn": "Elyara commanded me to protect them.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "إذا مضى الزمن فسيفقدون من يحبون.",
          "replyEn": "If time moves forward, they will lose everyone they love."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لا أعرف كيف أتركهم؛ لم أتعلم سوى المنع.",
          "replyEn": "I don't know how to let them go; I was only taught how to stop them."
        }
      ]
    },
    {
      "id": "D_ECHO_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "إذا مضى الزمن فسيفقدون من يحبون.",
      "textEn": "If time moves forward, they will lose everyone they love.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "إذا مضى الزمن فسيفقدون من يحبون.",
          "replyEn": "If time moves forward, they will lose everyone they love."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لا أعرف كيف أتركهم؛ لم أتعلم سوى المنع.",
          "replyEn": "I don't know how to let them go; I was only taught how to stop them."
        }
      ]
    },
    {
      "id": "D_ECHO_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "أمرتني إليارا أن أحميهم.",
      "textEn": "Elyara commanded me to protect them.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "إذا مضى الزمن فسيفقدون من يحبون.",
          "replyEn": "If time moves forward, they will lose everyone they love."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لا أعرف كيف أتركهم؛ لم أتعلم سوى المنع.",
          "replyEn": "I don't know how to let them go; I was only taught how to stop them."
        }
      ]
    },
    {
      "id": "D_ECHO_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "لا أعرف كيف أتركهم؛ لم أتعلم سوى المنع.",
      "textEn": "I don't know how to let them go; I was only taught how to stop them.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "إذا مضى الزمن فسيفقدون من يحبون.",
          "replyEn": "If time moves forward, they will lose everyone they love."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "لا أعرف كيف أتركهم؛ لم أتعلم سوى المنع.",
          "replyEn": "I don't know how to let them go; I was only taught how to stop them."
        }
      ]
    },
    {
      "id": "D_ECHO_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "لا تفتحوا الباب. خلفه فراق وخطأ وموت.",
      "textEn": "Do not open the door. Beyond it lie parting, error, and loss.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "إذا مضى الزمن فسيفقدون من يحبون.",
          "replyEn": "If time moves forward, they will lose everyone they love."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لا أعرف كيف أتركهم؛ لم أتعلم سوى المنع.",
          "replyEn": "I don't know how to let them go; I was only taught how to stop them."
        }
      ]
    },
    {
      "id": "D_ECHO_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "إذا مضى الزمن فسيفقدون من يحبون.",
      "textEn": "If time moves forward, they will lose everyone they love.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "إذا مضى الزمن فسيفقدون من يحبون.",
          "replyEn": "If time moves forward, they will lose everyone they love."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "لا أعرف كيف أتركهم؛ لم أتعلم سوى المنع.",
          "replyEn": "I don't know how to let them go; I was only taught how to stop them."
        }
      ]
    },
    {
      "id": "D_ECHO_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "لا أعرف كيف أتركهم؛ لم أتعلم سوى المنع.",
      "textEn": "I don't know how to let them go; I was only taught how to stop them.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "إذا مضى الزمن فسيفقدون من يحبون.",
          "replyEn": "If time moves forward, they will lose everyone they love."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لا أعرف كيف أتركهم؛ لم أتعلم سوى المنع.",
          "replyEn": "I don't know how to let them go; I was only taught how to stop them."
        }
      ]
    },
    {
      "id": "D_ECHO_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "لا أعرف كيف أتركهم؛ لم أتعلم سوى المنع.",
      "textEn": "I don't know how to let them go; I was only taught how to stop them.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "إذا مضى الزمن فسيفقدون من يحبون.",
          "replyEn": "If time moves forward, they will lose everyone they love."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "لا أعرف كيف أتركهم؛ لم أتعلم سوى المنع.",
          "replyEn": "I don't know how to let them go; I was only taught how to stop them."
        }
      ]
    }
  ],
  "SUHA": [
    {
      "id": "D_SUHA_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "كل طريق له إيقاع، حتى الذي لا نعرف نهايته.",
      "textEn": "Every road carries a rhythm—even the ones whose end we can't see.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "لا تسجل اللحن كله؛ اترك للناس مساحة ليغنوه.",
          "replyEn": "Don't record the whole melody; leave people room to sing it."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "صار للنُزل صوت لا يشبه عصراً واحداً.",
          "replyEn": "The tavern has found a voice that belongs to no single era."
        }
      ]
    },
    {
      "id": "D_SUHA_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "سمعت في الغابة نغمة تشبه باباً يفتح.",
      "textEn": "In the forest I heard a note that sounded like a door opening.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "لا تسجل اللحن كله؛ اترك للناس مساحة ليغنوه.",
          "replyEn": "Don't record the whole melody; leave people room to sing it."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "صار للنُزل صوت لا يشبه عصراً واحداً.",
          "replyEn": "The tavern has found a voice that belongs to no single era."
        }
      ]
    },
    {
      "id": "D_SUHA_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "سمعت في الغابة نغمة تشبه باباً يفتح.",
      "textEn": "In the forest I heard a note that sounded like a door opening.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "لا تسجل اللحن كله؛ اترك للناس مساحة ليغنوه.",
          "replyEn": "Don't record the whole melody; leave people room to sing it."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "صار للنُزل صوت لا يشبه عصراً واحداً.",
          "replyEn": "The tavern has found a voice that belongs to no single era."
        }
      ]
    },
    {
      "id": "D_SUHA_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "لا تسجل اللحن كله؛ اترك للناس مساحة ليغنوه.",
      "textEn": "Don't record the whole melody; leave people room to sing it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "لا تسجل اللحن كله؛ اترك للناس مساحة ليغنوه.",
          "replyEn": "Don't record the whole melody; leave people room to sing it."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "صار للنُزل صوت لا يشبه عصراً واحداً.",
          "replyEn": "The tavern has found a voice that belongs to no single era."
        }
      ]
    },
    {
      "id": "D_SUHA_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "سمعت في الغابة نغمة تشبه باباً يفتح.",
      "textEn": "In the forest I heard a note that sounded like a door opening.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "لا تسجل اللحن كله؛ اترك للناس مساحة ليغنوه.",
          "replyEn": "Don't record the whole melody; leave people room to sing it."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "صار للنُزل صوت لا يشبه عصراً واحداً.",
          "replyEn": "The tavern has found a voice that belongs to no single era."
        }
      ]
    },
    {
      "id": "D_SUHA_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "صار للنُزل صوت لا يشبه عصراً واحداً.",
      "textEn": "The tavern has found a voice that belongs to no single era.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "لا تسجل اللحن كله؛ اترك للناس مساحة ليغنوه.",
          "replyEn": "Don't record the whole melody; leave people room to sing it."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "صار للنُزل صوت لا يشبه عصراً واحداً.",
          "replyEn": "The tavern has found a voice that belongs to no single era."
        }
      ]
    },
    {
      "id": "D_SUHA_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "كل طريق له إيقاع، حتى الذي لا نعرف نهايته.",
      "textEn": "Every road carries a rhythm—even the ones whose end we can't see.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "لا تسجل اللحن كله؛ اترك للناس مساحة ليغنوه.",
          "replyEn": "Don't record the whole melody; leave people room to sing it."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "صار للنُزل صوت لا يشبه عصراً واحداً.",
          "replyEn": "The tavern has found a voice that belongs to no single era."
        }
      ]
    },
    {
      "id": "D_SUHA_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "لا تسجل اللحن كله؛ اترك للناس مساحة ليغنوه.",
      "textEn": "Don't record the whole melody; leave people room to sing it.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "لا تسجل اللحن كله؛ اترك للناس مساحة ليغنوه.",
          "replyEn": "Don't record the whole melody; leave people room to sing it."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "صار للنُزل صوت لا يشبه عصراً واحداً.",
          "replyEn": "The tavern has found a voice that belongs to no single era."
        }
      ]
    },
    {
      "id": "D_SUHA_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "صار للنُزل صوت لا يشبه عصراً واحداً.",
      "textEn": "The tavern has found a voice that belongs to no single era.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "لا تسجل اللحن كله؛ اترك للناس مساحة ليغنوه.",
          "replyEn": "Don't record the whole melody; leave people room to sing it."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "صار للنُزل صوت لا يشبه عصراً واحداً.",
          "replyEn": "The tavern has found a voice that belongs to no single era."
        }
      ]
    },
    {
      "id": "D_SUHA_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "صار للنُزل صوت لا يشبه عصراً واحداً.",
      "textEn": "The tavern has found a voice that belongs to no single era.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "لا تسجل اللحن كله؛ اترك للناس مساحة ليغنوه.",
          "replyEn": "Don't record the whole melody; leave people room to sing it."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "صار للنُزل صوت لا يشبه عصراً واحداً.",
          "replyEn": "The tavern has found a voice that belongs to no single era."
        }
      ]
    }
  ],
  "MAZEN": [
    {
      "id": "D_MAZEN_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "الحارس لا يملك الباب؛ هو مسؤول عما يسمح له بالمرور.",
      "textEn": "A gatekeeper doesn't own the door—only the responsibility for what passes through.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "لا أطلب أن تسامحني؛ أطلب أن تسمع القصة.",
          "replyEn": "I'm not asking for forgiveness; I'm asking you to hear the story."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "يمكننا منع تكرار الخطأ حتى إن لم نعد للماضي.",
          "replyEn": "We can stop the mistake from repeating, even if we can't return to the past."
        }
      ]
    },
    {
      "id": "D_MAZEN_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "تركت مكاني ليلة اختفى الحارس، وما زلت أسمع الجرس.",
      "textEn": "I left my post the night the Keeper vanished, and I still hear the bell.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "لا أطلب أن تسامحني؛ أطلب أن تسمع القصة.",
          "replyEn": "I'm not asking for forgiveness; I'm asking you to hear the story."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "يمكننا منع تكرار الخطأ حتى إن لم نعد للماضي.",
          "replyEn": "We can stop the mistake from repeating, even if we can't return to the past."
        }
      ]
    },
    {
      "id": "D_MAZEN_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "تركت مكاني ليلة اختفى الحارس، وما زلت أسمع الجرس.",
      "textEn": "I left my post the night the Keeper vanished, and I still hear the bell.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "لا أطلب أن تسامحني؛ أطلب أن تسمع القصة.",
          "replyEn": "I'm not asking for forgiveness; I'm asking you to hear the story."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "يمكننا منع تكرار الخطأ حتى إن لم نعد للماضي.",
          "replyEn": "We can stop the mistake from repeating, even if we can't return to the past."
        }
      ]
    },
    {
      "id": "D_MAZEN_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "لا أطلب أن تسامحني؛ أطلب أن تسمع القصة.",
      "textEn": "I'm not asking for forgiveness; I'm asking you to hear the story.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "لا أطلب أن تسامحني؛ أطلب أن تسمع القصة.",
          "replyEn": "I'm not asking for forgiveness; I'm asking you to hear the story."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "يمكننا منع تكرار الخطأ حتى إن لم نعد للماضي.",
          "replyEn": "We can stop the mistake from repeating, even if we can't return to the past."
        }
      ]
    },
    {
      "id": "D_MAZEN_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "تركت مكاني ليلة اختفى الحارس، وما زلت أسمع الجرس.",
      "textEn": "I left my post the night the Keeper vanished, and I still hear the bell.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "لا أطلب أن تسامحني؛ أطلب أن تسمع القصة.",
          "replyEn": "I'm not asking for forgiveness; I'm asking you to hear the story."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "يمكننا منع تكرار الخطأ حتى إن لم نعد للماضي.",
          "replyEn": "We can stop the mistake from repeating, even if we can't return to the past."
        }
      ]
    },
    {
      "id": "D_MAZEN_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "يمكننا منع تكرار الخطأ حتى إن لم نعد للماضي.",
      "textEn": "We can stop the mistake from repeating, even if we can't return to the past.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "لا أطلب أن تسامحني؛ أطلب أن تسمع القصة.",
          "replyEn": "I'm not asking for forgiveness; I'm asking you to hear the story."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "يمكننا منع تكرار الخطأ حتى إن لم نعد للماضي.",
          "replyEn": "We can stop the mistake from repeating, even if we can't return to the past."
        }
      ]
    },
    {
      "id": "D_MAZEN_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "الحارس لا يملك الباب؛ هو مسؤول عما يسمح له بالمرور.",
      "textEn": "A gatekeeper doesn't own the door—only the responsibility for what passes through.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "لا أطلب أن تسامحني؛ أطلب أن تسمع القصة.",
          "replyEn": "I'm not asking for forgiveness; I'm asking you to hear the story."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "يمكننا منع تكرار الخطأ حتى إن لم نعد للماضي.",
          "replyEn": "We can stop the mistake from repeating, even if we can't return to the past."
        }
      ]
    },
    {
      "id": "D_MAZEN_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "لا أطلب أن تسامحني؛ أطلب أن تسمع القصة.",
      "textEn": "I'm not asking for forgiveness; I'm asking you to hear the story.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "لا أطلب أن تسامحني؛ أطلب أن تسمع القصة.",
          "replyEn": "I'm not asking for forgiveness; I'm asking you to hear the story."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "يمكننا منع تكرار الخطأ حتى إن لم نعد للماضي.",
          "replyEn": "We can stop the mistake from repeating, even if we can't return to the past."
        }
      ]
    },
    {
      "id": "D_MAZEN_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "يمكننا منع تكرار الخطأ حتى إن لم نعد للماضي.",
      "textEn": "We can stop the mistake from repeating, even if we can't return to the past.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "لا أطلب أن تسامحني؛ أطلب أن تسمع القصة.",
          "replyEn": "I'm not asking for forgiveness; I'm asking you to hear the story."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "يمكننا منع تكرار الخطأ حتى إن لم نعد للماضي.",
          "replyEn": "We can stop the mistake from repeating, even if we can't return to the past."
        }
      ]
    },
    {
      "id": "D_MAZEN_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "يمكننا منع تكرار الخطأ حتى إن لم نعد للماضي.",
      "textEn": "We can stop the mistake from repeating, even if we can't return to the past.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "لا أطلب أن تسامحني؛ أطلب أن تسمع القصة.",
          "replyEn": "I'm not asking for forgiveness; I'm asking you to hear the story."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "يمكننا منع تكرار الخطأ حتى إن لم نعد للماضي.",
          "replyEn": "We can stop the mistake from repeating, even if we can't return to the past."
        }
      ]
    }
  ],
  "RUBA": [
    {
      "id": "D_RUBA_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "العلاج الذي لا يصل للمحتاج لا يكتمل نجاحه.",
      "textEn": "A cure that never reaches those in need is never truly complete.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أريد كتابة الوصفة وتركها للجميع.",
          "replyEn": "I want to write the remedy down and leave it for everyone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "المعرفة تنمو حين تنتقل، لا حين تُقفل.",
          "replyEn": "Knowledge grows when it travels, not when it's locked away."
        }
      ]
    },
    {
      "id": "D_RUBA_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "الأعشاب لا تصنع معجزة؛ تمنح الجسد فرصة.",
      "textEn": "Herbs don't work miracles; they simply give the body a chance.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أريد كتابة الوصفة وتركها للجميع.",
          "replyEn": "I want to write the remedy down and leave it for everyone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "المعرفة تنمو حين تنتقل، لا حين تُقفل.",
          "replyEn": "Knowledge grows when it travels, not when it's locked away."
        }
      ]
    },
    {
      "id": "D_RUBA_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "الأعشاب لا تصنع معجزة؛ تمنح الجسد فرصة.",
      "textEn": "Herbs don't work miracles; they simply give the body a chance.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أريد كتابة الوصفة وتركها للجميع.",
          "replyEn": "I want to write the remedy down and leave it for everyone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "المعرفة تنمو حين تنتقل، لا حين تُقفل.",
          "replyEn": "Knowledge grows when it travels, not when it's locked away."
        }
      ]
    },
    {
      "id": "D_RUBA_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "أريد كتابة الوصفة وتركها للجميع.",
      "textEn": "I want to write the remedy down and leave it for everyone.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أريد كتابة الوصفة وتركها للجميع.",
          "replyEn": "I want to write the remedy down and leave it for everyone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "المعرفة تنمو حين تنتقل، لا حين تُقفل.",
          "replyEn": "Knowledge grows when it travels, not when it's locked away."
        }
      ]
    },
    {
      "id": "D_RUBA_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "الأعشاب لا تصنع معجزة؛ تمنح الجسد فرصة.",
      "textEn": "Herbs don't work miracles; they simply give the body a chance.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أريد كتابة الوصفة وتركها للجميع.",
          "replyEn": "I want to write the remedy down and leave it for everyone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "المعرفة تنمو حين تنتقل، لا حين تُقفل.",
          "replyEn": "Knowledge grows when it travels, not when it's locked away."
        }
      ]
    },
    {
      "id": "D_RUBA_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "المعرفة تنمو حين تنتقل، لا حين تُقفل.",
      "textEn": "Knowledge grows when it travels, not when it's locked away.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أريد كتابة الوصفة وتركها للجميع.",
          "replyEn": "I want to write the remedy down and leave it for everyone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "المعرفة تنمو حين تنتقل، لا حين تُقفل.",
          "replyEn": "Knowledge grows when it travels, not when it's locked away."
        }
      ]
    },
    {
      "id": "D_RUBA_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "العلاج الذي لا يصل للمحتاج لا يكتمل نجاحه.",
      "textEn": "A cure that never reaches those in need is never truly complete.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أريد كتابة الوصفة وتركها للجميع.",
          "replyEn": "I want to write the remedy down and leave it for everyone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "المعرفة تنمو حين تنتقل، لا حين تُقفل.",
          "replyEn": "Knowledge grows when it travels, not when it's locked away."
        }
      ]
    },
    {
      "id": "D_RUBA_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "أريد كتابة الوصفة وتركها للجميع.",
      "textEn": "I want to write the remedy down and leave it for everyone.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أريد كتابة الوصفة وتركها للجميع.",
          "replyEn": "I want to write the remedy down and leave it for everyone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "المعرفة تنمو حين تنتقل، لا حين تُقفل.",
          "replyEn": "Knowledge grows when it travels, not when it's locked away."
        }
      ]
    },
    {
      "id": "D_RUBA_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "المعرفة تنمو حين تنتقل، لا حين تُقفل.",
      "textEn": "Knowledge grows when it travels, not when it's locked away.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "أريد كتابة الوصفة وتركها للجميع.",
          "replyEn": "I want to write the remedy down and leave it for everyone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "المعرفة تنمو حين تنتقل، لا حين تُقفل.",
          "replyEn": "Knowledge grows when it travels, not when it's locked away."
        }
      ]
    },
    {
      "id": "D_RUBA_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "المعرفة تنمو حين تنتقل، لا حين تُقفل.",
      "textEn": "Knowledge grows when it travels, not when it's locked away.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "أريد كتابة الوصفة وتركها للجميع.",
          "replyEn": "I want to write the remedy down and leave it for everyone."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "المعرفة تنمو حين تنتقل، لا حين تُقفل.",
          "replyEn": "Knowledge grows when it travels, not when it's locked away."
        }
      ]
    }
  ],
  "DAL": [
    {
      "id": "D_DAL_INTRO_01",
      "situation": "intro",
      "situationAr": "اللقاء الأول",
      "textAr": "حالة المهمة غير محسومة. الرغبة: الاستمرار.",
      "textEn": "Mission status: unresolved. Preference: continue.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "اكتشفت أن الانتظار قد يكون قراراً لا عطلاً.",
          "replyEn": "I discovered that waiting can be a decision, not a malfunction."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "أختار مرافقة نوفا. القرار صادر مني.",
          "replyEn": "I choose to accompany Nova. This decision is my own."
        }
      ]
    },
    {
      "id": "D_DAL_DAILY_02",
      "situation": "daily",
      "situationAr": "التحية اليومية",
      "textAr": "أفضل الاحتفاظ بسجلي حتى لو لم يكتمل.",
      "textEn": "I prefer keeping my log, even if incomplete.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "اكتشفت أن الانتظار قد يكون قراراً لا عطلاً.",
          "replyEn": "I discovered that waiting can be a decision, not a malfunction."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "أختار مرافقة نوفا. القرار صادر مني.",
          "replyEn": "I choose to accompany Nova. This decision is my own."
        }
      ]
    },
    {
      "id": "D_DAL_SUCCESS_03",
      "situation": "success",
      "situationAr": "بعد نجاح",
      "textAr": "أفضل الاحتفاظ بسجلي حتى لو لم يكتمل.",
      "textEn": "I prefer keeping my log, even if incomplete.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "اكتشفت أن الانتظار قد يكون قراراً لا عطلاً.",
          "replyEn": "I discovered that waiting can be a decision, not a malfunction."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "أختار مرافقة نوفا. القرار صادر مني.",
          "replyEn": "I choose to accompany Nova. This decision is my own."
        }
      ]
    },
    {
      "id": "D_DAL_FAIL_04",
      "situation": "fail",
      "situationAr": "بعد تعثر",
      "textAr": "اكتشفت أن الانتظار قد يكون قراراً لا عطلاً.",
      "textEn": "I discovered that waiting can be a decision, not a malfunction.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "اكتشفت أن الانتظار قد يكون قراراً لا عطلاً.",
          "replyEn": "I discovered that waiting can be a decision, not a malfunction."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "أختار مرافقة نوفا. القرار صادر مني.",
          "replyEn": "I choose to accompany Nova. This decision is my own."
        }
      ]
    },
    {
      "id": "D_DAL_TRUST_05",
      "situation": "trust",
      "situationAr": "الثقة المرتفعة",
      "textAr": "أفضل الاحتفاظ بسجلي حتى لو لم يكتمل.",
      "textEn": "I prefer keeping my log, even if incomplete.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "اكتشفت أن الانتظار قد يكون قراراً لا عطلاً.",
          "replyEn": "I discovered that waiting can be a decision, not a malfunction."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "أختار مرافقة نوفا. القرار صادر مني.",
          "replyEn": "I choose to accompany Nova. This decision is my own."
        }
      ]
    },
    {
      "id": "D_DAL_HURT_06",
      "situation": "hurt",
      "situationAr": "الخذلان",
      "textAr": "أختار مرافقة نوفا. القرار صادر مني.",
      "textEn": "I choose to accompany Nova. This decision is my own.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "اكتشفت أن الانتظار قد يكون قراراً لا عطلاً.",
          "replyEn": "I discovered that waiting can be a decision, not a malfunction."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "أختار مرافقة نوفا. القرار صادر مني.",
          "replyEn": "I choose to accompany Nova. This decision is my own."
        }
      ]
    },
    {
      "id": "D_DAL_HELP_07",
      "situation": "help",
      "situationAr": "طلب مساعدة",
      "textAr": "حالة المهمة غير محسومة. الرغبة: الاستمرار.",
      "textEn": "Mission status: unresolved. Preference: continue.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "اكتشفت أن الانتظار قد يكون قراراً لا عطلاً.",
          "replyEn": "I discovered that waiting can be a decision, not a malfunction."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "أختار مرافقة نوفا. القرار صادر مني.",
          "replyEn": "I choose to accompany Nova. This decision is my own."
        }
      ]
    },
    {
      "id": "D_DAL_REFUSE_08",
      "situation": "refuse",
      "situationAr": "رفض الطلب",
      "textAr": "اكتشفت أن الانتظار قد يكون قراراً لا عطلاً.",
      "textEn": "I discovered that waiting can be a decision, not a malfunction.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "اكتشفت أن الانتظار قد يكون قراراً لا عطلاً.",
          "replyEn": "I discovered that waiting can be a decision, not a malfunction."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "iron",
          "replyAr": "أختار مرافقة نوفا. القرار صادر مني.",
          "replyEn": "I choose to accompany Nova. This decision is my own."
        }
      ]
    },
    {
      "id": "D_DAL_PERSONAL_09",
      "situation": "personal",
      "situationAr": "المهمة الشخصية",
      "textAr": "أختار مرافقة نوفا. القرار صادر مني.",
      "textEn": "I choose to accompany Nova. This decision is my own.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 3,
          "align": "balance",
          "replyAr": "اكتشفت أن الانتظار قد يكون قراراً لا عطلاً.",
          "replyEn": "I discovered that waiting can be a decision, not a malfunction."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "أختار مرافقة نوفا. القرار صادر مني.",
          "replyEn": "I choose to accompany Nova. This decision is my own."
        }
      ]
    },
    {
      "id": "D_DAL_FINAL_10",
      "situation": "final",
      "situationAr": "الفصل الأخير",
      "textAr": "أختار مرافقة نوفا. القرار صادر مني.",
      "textEn": "I choose to accompany Nova. This decision is my own.",
      "choices": [
        {
          "ar": "أريد أن أفهم قبل أن أحكم.",
          "en": "I want to understand before I judge.",
          "rel": 2,
          "align": "balance",
          "replyAr": "اكتشفت أن الانتظار قد يكون قراراً لا عطلاً.",
          "replyEn": "I discovered that waiting can be a decision, not a malfunction."
        },
        {
          "ar": "لنؤجل الكلام ونفعل ما يجب الآن.",
          "en": "Let's save talk for later and do what must be done now.",
          "rel": 1,
          "align": "balance",
          "replyAr": "أختار مرافقة نوفا. القرار صادر مني.",
          "replyEn": "I choose to accompany Nova. This decision is my own."
        }
      ]
    }
  ]
};

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CT.DATA.DIALOGUE_PACKS;
  }
})(typeof window !== 'undefined' ? window : globalThis);
