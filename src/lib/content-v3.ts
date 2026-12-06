// Instructor-focused landing copy, structured after Abwaab's homepage.
// Arabic (Egyptian, peer-to-peer) first; English mirrors it.

export type Lang = "ar" | "en";

export const URLS = {
  signup: "https://college.raizlearn.com/signup?role=instructor",
  login: "https://college.raizlearn.com/login",
  demo: "https://college.raizlearn.com/for-instructors",
  k12: "https://raizlearn.com",
  email: "mailto:support@raizlearn.com",
  call:
    "mailto:support@raizlearn.com?subject=" +
    encodeURIComponent("Raiz College — booking a call") +
    "&body=" +
    encodeURIComponent(
      "Name:\nWhat I teach:\nNumber of students:\nBest time to call:\n",
    ),
};

const ar = {
  meta: {
    title: "رايز كولدج للمحاضرين — منصتك للتدريس باسمك",
    description:
      "ارفع محاضراتك، اعمل امتحانات من محاضرتك بالذكاء الاصطناعي، وخلّي طلابك يدفعوا بفوري أو InstaPay ويتسجلوا لوحدهم. التسجيل ببلاش.",
  },
  header: {
    links: [
      { href: "#features", label: "المميزات" },
      { href: "#earnings", label: "أرباحك" },
      { href: "#tools", label: "الأدوات" },
      { href: "#faq", label: "الأسئلة" },
    ],
    login: "عندي حساب",
    signup: "ابدأ كمحاضر",
    lang: "English",
    langLabel: "Switch to English",
    menu: "القائمة",
  },
  hero: {
    badge: "المرحلة الأولى · أماكن محدودة",
    title: "منصتك للتدريس، باسمك انت",
    sub: "ارفع محاضراتك، وخلّي المنصة تعمل منها امتحانات، وطلابك يدفعوا بفوري أو InstaPay ويتسجلوا لوحدهم. من غير تليجرام ولا سكرين شوت.",
    cta: "سجّل كمحاضر مجانًا",
    cta2: "جرّب الديمو",
    points: [
      "التسجيل ببلاش",
      "رسوم الدفع على الطالب",
      "نسبة أقل دائمًا للمحاضرين المؤسسين",
    ],
    shotAlt: "استوديو الكورس في رايز كولدج",
  },
  who: {
    title: "مين بيدرّس على رايز",
    sub: "أي حد عنده طلاب ومحتوى، وعايز يدير شغله من مكان واحد.",
    items: [
      { t: "دكتور جامعة", d: "بيشرح مواد الكلية للطلاب طول الترم." },
      { t: "معيد", d: "بيعمل مراجعات وحل امتحانات قبل الميدترم والفاينل." },
      { t: "محاضر شهادات مهنية", d: "CFA وACCA وCMA وPMP." },
      { t: "مدرس لغات", d: "IELTS وTOEFL والإنجليزي للجامعة." },
      { t: "صانع كورسات تقنية", d: "برمجة وتصميم وتحليل بيانات." },
      { t: "مدرب مهارات", d: "مهارات شغل وعرض وتواصل." },
    ],
  },
  earnings: {
    title: "احسب دخلك في الترم",
    sub: "حرّك الأرقام. دي أرقامك انت، مش توقعاتنا.",
    courses: "عدد الكورسات",
    students: "طلاب في كل كورس",
    price: "سعر الكورس",
    egp: "ج.م",
    total: "مبيعاتك في الترم",
    perMonth: (n: string) => `حوالي ${n} في الشهر على ترم 4 شهور`,
    notes: [
      "رسوم الدفع على الطالب، فسعرك بيوصلك كامل قبل نسبة المنصة.",
      "نسبة المنصة مكتوبة في اتفاقيتك قبل ما تنشر.",
      "مفيش اشتراك شهري، والتسجيل وتجهيز المحتوى ببلاش.",
    ],
    cta: "ابدأ ببلاش",
  },
  demoBanner: {
    title: "شوف المنصة كاملة قبل ما تسجّل",
    sub: "الديمو نسخة كاملة بمحتوى تجريبي، من غير حساب ومن غير بيانات.",
    cta: "افتح الديمو",
  },
  what: {
    title: "يعني إيه رايز كولدج؟",
    sub: "منصة واحدة فيها كل اللي بتعمله النهارده على تليجرام ودرايف وفوري والمنصة القديمة، باسمك انت.",
    items: [
      { t: "فيديو محمي", d: "مفيش تحميل، والجودة بتتظبط لوحدها حسب النت." },
      {
        t: "امتحانات من محاضرتك",
        d: "لحد 50 سؤال من ملف واحد، وانت بتراجع قبل النشر.",
      },
      {
        t: "دفع وتسجيل تلقائي",
        d: "فوري وكارت وInstaPay ومحافظ، والطالب بيدخل في ثواني.",
      },
      { t: "حصص لايف", d: "سبورة وتصويت وشات، والتسجيل بيفضل للطلاب." },
      { t: "متابعة كل طالب", d: "تقدّمه وإتقانه وحضوره في صفحة واحدة." },
    ],
  },
  tools: {
    title: "أدواتك جوّه المنصة",
    all: "سجّل وشوف الباقي",
    items: [
      {
        shot: "control",
        t: "استوديو الكورس",
        d: "ارفع واستورد ورتّب الدروس، والرفع شغال في الخلفية.",
        tags: ["رفع في الخلفية", "استيراد من رابط"],
      },
      {
        shot: "ai",
        t: "استوديو الامتحانات",
        d: "اختار المحاضرة والعدد والصعوبة، والأسئلة تطلع جاهزة للمراجعة.",
        tags: ["ذكاء اصطناعي", "تصحيح تلقائي"],
      },
      {
        shot: "store",
        t: "صفحة الكورس",
        d: "سعرك وكوبوناتك، وعام أو خاص بضغطة.",
        tags: ["سعرك انت", "كوبونات"],
      },
      {
        shot: "earnings",
        t: "صفحتك الموثّقة",
        d: "لينك واحد للبايو فيه كورساتك وأرقامك.",
        tags: ["صفحة عامة", "موثّقة"],
      },
      {
        shot: "hero",
        t: "مسار الكورس",
        d: "طلابك ماشيين في الكورس خطوة بخطوة.",
        tags: ["مسار", "تقدّم"],
      },
    ],
  },
  sell: {
    title: "تبيع إيه على رايز؟",
    sub: "كل حاجة ليها سعر انت اللي بتحدده.",
    example: "مثال",
    egp: "ج.م",
    items: [
      {
        t: "كورس كامل",
        d: "فيديوهات وملازم وتمارين وامتحانات، مرتبين في مسار.",
        price: "600",
      },
      {
        t: "بنك أسئلة أو امتحان",
        d: "امتحانات بتوقيت وتصحيح تلقائي، تتباع لوحدها.",
        price: "80",
      },
      {
        t: "ملزمة تفاعلية",
        d: "الـPDF بتاعك بيتحوّل لمذاكرة تفاعلية.",
        price: "50",
      },
      {
        t: "باقة مراجعة",
        d: "مراجعة نهائية قبل الامتحان بسعر خاص.",
        price: "250",
      },
    ],
    extras: "ومعاهم: كوبونات خصم بنسبتك ومدتك، وأكواد دعوة للدخول الخاص.",
  },
  team: {
    title: "فريق رايز معاك من الأول للآخر",
    items: [
      {
        t: "بننقل محتواك معاك",
        d: "استيراد من رابط، ولو محتاج بنقعد معاك وننقل الكورس.",
      },
      {
        t: "ريزو بيراجع امتحاناتك",
        d: "مراجعة بالذكاء الاصطناعي قبل ما الامتحان يوصل لطالب.",
      },
      {
        t: "دعم واتساب وتليجرام",
        d: "بيرد عليك الناس اللي بتبني المنصة، مش بوت.",
      },
      {
        t: "أرباحك بتوصلك",
        d: "سحب على حساب بنكي أو InstaPay أو فودافون كاش.",
      },
    ],
  },
  students: {
    title: "وطلابك هيلاقوا إيه؟",
    sub: "تجربة بتخلّيهم يذاكروا كل يوم، مش ليلة الامتحان بس.",
    items: [
      "خطة يوم جاهزة محسوبة من دروسك",
      "بطاقات ومراجعة متباعدة بتثبّت المعلومة",
      "دوري أسبوعي ونقاط نور",
      "تطبيق iOS وAndroid غير الويب",
      "أسئلة على الدرس في نفس النقطة",
    ],
    shotAlt: "الصفحة الرئيسية للطالب على رايز",
    mobileAlt: "صفحة انضمام الطالب على الموبايل",
  },
  subjects: {
    title: "بتدرّس إيه؟",
    items: [
      "الطب",
      "طب الأسنان",
      "الصيدلة",
      "التمريض",
      "الهندسة",
      "علوم الحاسب",
      "التجارة والمحاسبة",
      "الحقوق",
      "العلوم",
      "الآداب واللغات",
      "إدارة الأعمال",
      "الإحصاء",
      "CFA وACCA",
      "IELTS وTOEFL",
      "البرمجة",
      "التصميم",
    ],
  },
  faq: {
    title: "أسئلة بتتسأل كتير",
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
        q: "أرباحي بتوصلني إزاي؟",
        a: "رصيدك قدامك في لوحة الأرباح، وبتطلب السحب على حساب بنكي أو InstaPay أو فودافون كاش.",
      },
      {
        q: "ولو طالب طلب استرداد؟",
        a: "فيه فترة 7 أيام من أول دخول للكورس، وفريق الدعم بيتعامل مع الطلب.",
      },
      {
        q: "ولو جرّبت ومعجبنيش؟",
        a: "كل اللي بتجهزه بيفضل مسودة لحد ما تنشر. والديمو شغال من غير حساب.",
      },
    ],
  },
  cta: {
    title: "جاهز تبدأ؟ سجّل كمحاضر دلوقتي",
    sub: "التسجيل ببلاش، والمحاضرين المؤسسين ليهم نسبة أقل بشكل دائم.",
    button: "سجّل كمحاضر",
    button2: "احجز مكالمة",
  },
  footer: {
    about: "رايز كولدج — منصة تدريس كاملة للمحاضر المستقل.",
    cols: [
      {
        title: "المنصة",
        links: [
          ["سجّل كمحاضر", "signup"],
          ["عندي حساب", "login"],
          ["الديمو", "demo"],
        ],
      },
      {
        title: "رايز",
        links: [
          ["رايز للمدارس", "k12"],
          ["احجز مكالمة", "call"],
        ],
      },
      { title: "تواصل", links: [["support@raizlearn.com", "email"]] },
    ],
    pay: "طرق الدفع لطلابك",
    payments: [
      "فوري",
      "InstaPay",
      "فودافون كاش",
      "Visa",
      "Mastercard",
      "Paymob",
    ],
    legal: "© 2026 رايز. كل الحقوق محفوظة.",
  },
};

export type V3 = typeof ar;

const en: V3 = {
  meta: {
    title:
      "Raiz College for instructors — your teaching platform, under your name",
    description:
      "Upload your lectures, turn them into exams with AI, and let students pay with Fawry or InstaPay and enrol on their own. Free to sign up.",
  },
  header: {
    links: [
      { href: "#features", label: "Features" },
      { href: "#earnings", label: "Earnings" },
      { href: "#tools", label: "Tools" },
      { href: "#faq", label: "Questions" },
    ],
    login: "Log in",
    signup: "Start teaching",
    lang: "العربية",
    langLabel: "التبديل إلى العربية",
    menu: "Menu",
  },
  hero: {
    badge: "First phase · limited seats",
    title: "Your teaching platform, under your name",
    sub: "Upload your lectures, let the platform turn them into exams, and let students pay with Fawry or InstaPay and enrol on their own. No Telegram, no screenshots.",
    cta: "Sign up to teach, free",
    cta2: "Try the demo",
    points: [
      "Free to sign up",
      "Payment fees paid by the student",
      "Founding instructors keep a lower rate",
    ],
    shotAlt: "The Course Studio in Raiz College",
  },
  who: {
    title: "Who teaches on Raiz",
    sub: "Anyone with students and content who wants to run it all from one place.",
    items: [
      {
        t: "University lecturers",
        d: "Teaching faculty subjects through the term.",
      },
      {
        t: "Teaching assistants",
        d: "Running reviews and past papers before midterms and finals.",
      },
      { t: "Certification instructors", d: "CFA, ACCA, CMA and PMP." },
      { t: "Language teachers", d: "IELTS, TOEFL and university English." },
      {
        t: "Tech course creators",
        d: "Programming, design and data analysis.",
      },
      {
        t: "Skills trainers",
        d: "Workplace, presentation and communication skills.",
      },
    ],
  },
  earnings: {
    title: "Work out your semester",
    sub: "Move the numbers. They are yours, not our estimate.",
    courses: "Courses",
    students: "Students per course",
    price: "Course price",
    egp: "EGP",
    total: "Your sales this semester",
    perMonth: (n: string) => `About ${n} a month over a 4-month semester`,
    notes: [
      "Payment fees are paid by the student, so your price reaches you in full before the platform's share.",
      "The platform's share is written in your agreement before you publish.",
      "No monthly subscription; signing up and preparing content is free.",
    ],
    cta: "Start free",
  },
  demoBanner: {
    title: "See the whole platform before you sign up",
    sub: "The demo is a full copy with sample content, no account and no data needed.",
    cta: "Open the demo",
  },
  what: {
    title: "What is Raiz College?",
    sub: "One platform for everything you do today across Telegram, Drive, Fawry and the old course site, under your name.",
    items: [
      {
        t: "Protected video",
        d: "No downloads, and quality adapts to the connection.",
      },
      {
        t: "Exams from your lectures",
        d: "Up to 50 questions from one file, reviewed by you before publishing.",
      },
      {
        t: "Pay and enrol automatically",
        d: "Fawry, card, InstaPay and wallets; students are in within seconds.",
      },
      {
        t: "Live classes",
        d: "Whiteboard, polls and chat, with the recording kept for students.",
      },
      {
        t: "Follow every student",
        d: "Progress, mastery and attendance on one page.",
      },
    ],
  },
  tools: {
    title: "Your tools inside the platform",
    all: "Sign up to see the rest",
    items: [
      {
        shot: "control",
        t: "Course Studio",
        d: "Upload, import and order lessons while uploads run in the background.",
        tags: ["Background uploads", "Import from link"],
      },
      {
        shot: "ai",
        t: "Exam Studio",
        d: "Pick the lecture, count and difficulty; questions come out ready for review.",
        tags: ["AI", "Auto grading"],
      },
      {
        shot: "store",
        t: "Course page",
        d: "Your price and coupons, public or private in one tap.",
        tags: ["Your price", "Coupons"],
      },
      {
        shot: "earnings",
        t: "Your verified page",
        d: "One link for your bio with your courses and numbers.",
        tags: ["Public page", "Verified"],
      },
      {
        shot: "hero",
        t: "Course path",
        d: "Students move through the course step by step.",
        tags: ["Path", "Progress"],
      },
    ],
  },
  sell: {
    title: "What can you sell on Raiz?",
    sub: "Everything has a price that you set.",
    example: "e.g.",
    egp: "EGP",
    items: [
      {
        t: "A full course",
        d: "Videos, booklets, practice and exams, ordered as a path.",
        price: "600",
      },
      {
        t: "Question bank or exam",
        d: "Timed, auto-graded exams sold on their own.",
        price: "80",
      },
      {
        t: "Interactive booklet",
        d: "Your PDF becomes an interactive study layer.",
        price: "50",
      },
      {
        t: "Revision bundle",
        d: "A final review before the exam at its own price.",
        price: "250",
      },
    ],
    extras:
      "Plus discount coupons at your rate and duration, and invite codes for private access.",
  },
  team: {
    title: "The Raiz team, with you all the way",
    items: [
      {
        t: "We migrate with you",
        d: "Import from a link, and if you need it we sit with you and move the course.",
      },
      {
        t: "Rizo reviews your exams",
        d: "An AI review before an exam reaches any student.",
      },
      {
        t: "WhatsApp and Telegram support",
        d: "The people building the platform answer, not a bot.",
      },
      {
        t: "Your earnings reach you",
        d: "Withdraw to a bank account, InstaPay or Vodafone Cash.",
      },
    ],
  },
  students: {
    title: "And what do your students get?",
    sub: "An experience that keeps them studying every day, not only the night before the exam.",
    items: [
      "A ready day plan built from your lessons",
      "Flashcards and spaced review that make it stick",
      "A weekly league with Nour points",
      "iOS and Android apps besides the web",
      "Questions asked right at the point in the lesson",
    ],
    shotAlt: "The student home on Raiz",
    mobileAlt: "The student join page on mobile",
  },
  subjects: {
    title: "What do you teach?",
    items: [
      "Medicine",
      "Dentistry",
      "Pharmacy",
      "Nursing",
      "Engineering",
      "Computer science",
      "Commerce and accounting",
      "Law",
      "Science",
      "Arts and languages",
      "Business",
      "Statistics",
      "CFA and ACCA",
      "IELTS and TOEFL",
      "Programming",
      "Design",
    ],
  },
  faq: {
    title: "Common questions",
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
        q: "How do I get paid?",
        a: "Your balance sits in the earnings dashboard, and you request withdrawals to a bank account, InstaPay or Vodafone Cash.",
      },
      {
        q: "What if a student asks for a refund?",
        a: "There is a 7-day window from first access to the course, and our support team handles the request.",
      },
      {
        q: "What if I try it and don't like it?",
        a: "Everything you prepare stays a draft until you publish. And the demo needs no account.",
      },
    ],
  },
  cta: {
    title: "Ready to start? Sign up to teach now",
    sub: "Signing up is free, and founding instructors keep a permanently lower rate.",
    button: "Sign up to teach",
    button2: "Book a call",
  },
  footer: {
    about:
      "Raiz College — a complete teaching platform for the independent instructor.",
    cols: [
      {
        title: "Platform",
        links: [
          ["Sign up to teach", "signup"],
          ["Log in", "login"],
          ["Demo", "demo"],
        ],
      },
      {
        title: "Raiz",
        links: [
          ["Raiz for schools", "k12"],
          ["Book a call", "call"],
        ],
      },
      { title: "Contact", links: [["support@raizlearn.com", "email"]] },
    ],
    pay: "How your students pay",
    payments: [
      "Fawry",
      "InstaPay",
      "Vodafone Cash",
      "Visa",
      "Mastercard",
      "Paymob",
    ],
    legal: "© 2026 Raiz. All rights reserved.",
  },
};

export const V3_DICT: Record<Lang, V3> = { ar, en };
