// Copy for the sections added after the competitor review (Baims, Teachable,
// Thinkific, Kajabi, Udemy, Almentor). Arabic first, English mirrors it.

import type { Lang } from "./content";

export const BOOK_CALL =
  "mailto:support@raizlearn.com?subject=" +
  encodeURIComponent("Raiz College — booking a call") +
  "&body=" +
  encodeURIComponent("Name:\nWhat I teach:\nNumber of students:\nBest time to call:\n");

const ar = {
  nav: {
    outputs: "المنصة",
    earnings: "أرباحك",
    compare: "المقارنة",
    faq: "أسئلة",
  },
  hero: {
    cta2: "احجز مكالمة",
    facts: ["ويب + iOS + Android", "فوري · كارت · InstaPay · محافظ", "تسجيل تلقائي بعد الدفع", "عربي + English"],
  },
  earnings: {
    heading: "احسب دخلك في الترم",
    sub: "حرّك الأرقام. دي أرقامك انت، مش توقعاتنا.",
    courses: "عدد الكورسات",
    students: "طلاب في كل كورس",
    price: "سعر الكورس",
    egp: "ج.م",
    totalLabel: "مبيعاتك في الترم",
    perMonth: (n: string) => `حوالي ${n} في الشهر على ترم 4 شهور`,
    notes: [
      "رسوم الدفع على الطالب، فسعرك بيوصلك كامل قبل نسبة المنصة.",
      "نسبة المنصة مكتوبة في اتفاقيتك، والمحاضرين المؤسسين ليهم نسبة أقل بشكل دائم.",
      "من غير اشتراك شهري بالدولار، والتسجيل وتجهيز المحتوى ببلاش.",
    ],
    cta: "ابدأ ببلاش",
  },
  compare: {
    heading: "رايز قدّام البدائل",
    cols: ["", "رايز كولدج", "منصات الكورسات العالمية", "تليجرام + درايف + فوري يدوي"],
    rows: [
      ["عربي بالكامل ومن اليمين للشمال", "yes", "no", "yes"],
      ["أسعار بالجنيه المصري", "yes", "بالدولار", "yes"],
      ["فوري وInstaPay وفودافون كاش", "yes", "كروت وPayPal", "يدوي"],
      ["الطالب بيتسجل تلقائي بعد الدفع", "yes", "yes", "سكرين شوت وكود"],
      ["اشتراك شهري على المحاضر", "ببلاش للبدء", "من 39$ في الشهر", "ببلاش"],
      ["امتحانات وبطاقات من محاضراتك", "yes", "حسب الباقة", "no"],
      ["خطة يوم ومراجعة متباعدة للطالب", "yes", "no", "no"],
      ["فيديو محمي من التحميل", "yes", "yes", "no"],
      ["دعم بالمصري من اللي بانيين المنصة", "yes", "بالإنجليزي", "no"],
    ],
    yes: "أيوه",
    no: "لأ",
    note: "أسعار المنصات العالمية من صفحات الأسعار بتاعتها في ديسمبر 2026.",
  },
  support: {
    heading: "مش بس استضافة",
    items: [
      ["بننقل محتواك معاك", "استيراد من رابط، ولو محتاج بنقعد معاك وننقل الكورس خطوة بخطوة."],
      ["دعم على واتساب وتليجرام", "بيرد عليك الناس اللي بتبني المنصة، مش بوت ولا تذاكر."],
      ["أرباحك بتوصلك", "سحب على حساب بنكي أو InstaPay أو فودافون كاش، وكل عملية متسجلة قدامك."],
      ["صفحة موثّقة باسمك", "لينك واحد تحطه في البايو، فيه كورساتك وامتحاناتك وملازمك."],
    ],
    startHeading: "تبدأ إزاي",
    steps: [
      ["اعمل حسابك ببلاش", "إيميل أو جوجل، في دقيقة."],
      ["ارفع محتواك أو ننقله معاك", "كل حاجة بتفضل مسودة لحد ما تنشر."],
      ["ابعت اللينك لطلابك", "بيدفعوا ويتسجلوا لوحدهم، وانت تتابع."],
    ],
  },
  faq: {
    heading: "قبل ما تسأل",
    items: [
      {
        q: "بكام؟ وإيه نسبة المنصة؟",
        a: "التسجيل وتجهيز المحتوى ببلاش، ومفيش اشتراك شهري. المنصة بتاخد نسبة من كل عملية بيع، مكتوبة في اتفاقيتك قبل ما تنشر، والمحاضرين المؤسسين ليهم نسبة أقل بشكل دائم. رسوم الدفع على الطالب.",
      },
      {
        q: "طلابي هيبقوا ملك المنصة؟",
        a: "لأ. طلابك بيدخلوا من لينكك وبيشوفوا محتواك انت. مش بنبعتلهم إعلانات، ولا بنعرض عليهم كورسات لمحاضرين تانيين.",
      },
      {
        q: "محتوايا ملك مين؟",
        a: "ملكك انت. تقدر تمسح المحاضرات وكل اللي اتولّد منها في أي وقت، وتاخد محتواك معاك لو مشيت.",
      },
      {
        q: "أرباحي بتوصلني إمتى وإزاي؟",
        a: "رصيدك قدامك في لوحة الأرباح، وبتطلب السحب على حساب بنكي أو InstaPay أو فودافون كاش.",
      },
      {
        q: "ولو طالب طلب استرداد؟",
        a: "فيه فترة 7 أيام من أول دخول للكورس، وفريق الدعم بيتعامل مع الطلب.",
      },
      {
        q: "ليه مفيش تحميل للفيديو؟",
        a: "عشان شغلك يفضل محمي. الطالب بيتفرّج جوّه المنصة من أي جهاز من أجهزته، وانت بتشوف الأجهزة اللي بيفتح منها.",
      },
      {
        q: "ولو جرّبت ومعجبنيش؟",
        a: "كل اللي بتجهزه بيفضل مسودة لحد ما تقرر تنشره. والديمو شغال من غير حساب أصلًا.",
      },
    ],
  },
  cta: {
    lines: ["كورسك كله", "في مكان واحد"],
    body: "بنفتح المرحلة الأولى لعدد محدود من المحاضرين، عشان نقف مع كل واحد في النقل والإعداد. المحاضرين المؤسسين ليهم نسبة أقل بشكل دائم.",
    button: "احجز مكانك",
    button2: "احجز مكالمة",
    demo: "أو جرّب الديمو من غير حساب",
  },
};

export type Extra = typeof ar;

const en: Extra = {
  nav: {
    outputs: "Platform",
    earnings: "Earnings",
    compare: "Compare",
    faq: "Questions",
  },
  hero: {
    cta2: "Book a call",
    facts: ["Web + iOS + Android", "Fawry · card · InstaPay · wallets", "Auto-enrol on payment", "Arabic + English"],
  },
  earnings: {
    heading: "Work out your semester",
    sub: "Move the numbers. They are yours, not our estimate.",
    courses: "Courses",
    students: "Students per course",
    price: "Course price",
    egp: "EGP",
    totalLabel: "Your sales this semester",
    perMonth: (n: string) => `About ${n} a month over a 4-month semester`,
    notes: [
      "Payment fees are paid by the student, so your price reaches you in full before the platform's share.",
      "The platform's share is written in your agreement, and founding instructors keep a permanently lower rate.",
      "No monthly dollar subscription; signing up and preparing content is free.",
    ],
    cta: "Start free",
  },
  compare: {
    heading: "Raiz against the alternatives",
    cols: ["", "Raiz College", "Global course platforms", "Telegram + Drive + manual Fawry"],
    rows: [
      ["Fully Arabic, right to left", "yes", "no", "yes"],
      ["Prices in Egyptian pounds", "yes", "In dollars", "yes"],
      ["Fawry, InstaPay, Vodafone Cash", "yes", "Cards and PayPal", "By hand"],
      ["Student enrolled automatically on payment", "yes", "yes", "Screenshot and code"],
      ["Monthly fee for the instructor", "Free to start", "From $39 a month", "Free"],
      ["Exams and flashcards from your lectures", "yes", "Depends on plan", "no"],
      ["Day plan and spaced review for students", "yes", "no", "no"],
      ["Video protected from download", "yes", "yes", "no"],
      ["Support in Egyptian Arabic from the builders", "yes", "In English", "no"],
    ],
    yes: "Yes",
    no: "No",
    note: "Global platform prices from their pricing pages, December 2026.",
  },
  support: {
    heading: "More than hosting",
    items: [
      ["We migrate with you", "Import from a link, and if you need it we sit with you and move the course step by step."],
      ["Support on WhatsApp and Telegram", "The people building the platform answer, not a bot or a ticket queue."],
      ["Your earnings reach you", "Withdraw to a bank account, InstaPay or Vodafone Cash, with every transaction recorded."],
      ["A verified page in your name", "One link for your bio, with your courses, exams and booklets."],
    ],
    startHeading: "How to start",
    steps: [
      ["Make a free account", "Email or Google, in a minute."],
      ["Upload, or we migrate with you", "Everything stays a draft until you publish."],
      ["Send the link to your students", "They pay and enrol on their own while you follow along."],
    ],
  },
  faq: {
    heading: "Before you ask",
    items: [
      {
        q: "What does it cost, and what is the platform's share?",
        a: "Signing up and preparing content is free, with no monthly fee. The platform takes a share of each sale, written in your agreement before you publish, and founding instructors keep a permanently lower rate. Payment fees are paid by the student.",
      },
      {
        q: "Will my students belong to the platform?",
        a: "No. They come in through your link and see your content. We send them no ads and market no other instructors to them.",
      },
      {
        q: "Who owns my content?",
        a: "You do. Delete your lectures and everything generated from them any time, and take your content with you if you leave.",
      },
      {
        q: "When and how do I get paid?",
        a: "Your balance sits in the earnings dashboard, and you request withdrawals to a bank account, InstaPay or Vodafone Cash.",
      },
      {
        q: "What if a student asks for a refund?",
        a: "There is a 7-day window from first access to the course, and our support team handles the request.",
      },
      {
        q: "Why can't students download videos?",
        a: "To keep your work protected. Students watch inside the platform from any of their devices, and you see which devices they use.",
      },
      {
        q: "What if I try it and don't like it?",
        a: "Everything you prepare stays a draft until you publish it. And the demo needs no account at all.",
      },
    ],
  },
  cta: {
    lines: ["Your whole course,", "one place"],
    body: "We are opening the first phase to a limited number of instructors, so we can stand with each one through migration and setup. Founding instructors keep a permanently lower rate.",
    button: "Reserve your seat",
    button2: "Book a call",
    demo: "or try the demo without an account",
  },
};

export const EXTRA: Record<Lang, Extra> = { ar, en };
