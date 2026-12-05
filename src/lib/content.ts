// All page copy, Arabic first. Most wording is adapted from the Raiz College
// product's own i18n strings (packages/i18n in als-platform).

export type Lang = "ar" | "en";

export const LINKS = {
  instructorSignup: "https://college.raizlearn.com/signup?role=instructor",
  studentSignup: "https://college.raizlearn.com/signup",
  demo: "https://college.raizlearn.com/for-instructors",
  app: "https://college.raizlearn.com",
  k12: "https://raizlearn.com",
  email: "mailto:support@raizlearn.com",
};

const ar = {
  meta: {
    title: "رايز كولدج — منصة تدريس كاملة للمحاضر المستقل",
    description:
      "الفيديو والامتحانات والدفع ومتابعة الطلاب في مكان واحد باسمك. طلابك بيدفعوا ويتسجلوا لوحدهم، ومحاضرتك بتتحول لامتحان.",
  },
  nav: {
    outputs: "المنصة",
    journey: "الرحلة",
    publish: "انشر بشروطك",
    faq: "أسئلة",
    cta: "سجّل كمحاضر",
    lang: "EN",
    langLabel: "Switch to English",
    menu: "القائمة",
  },
  hero: {
    lines: ["درّس", "باسمك انت"],
    sub: "منصة تدريس كاملة للمحاضر الجامعي المستقل: الفيديو والامتحانات والدفع ومتابعة الطلاب، في مكان واحد.",
    cta: "سجّل كمحاضر مجانًا",
    figure: "50",
    figureText: "سؤال من محاضرة واحدة",
    shotAlt: "استوديو الكورس في رايز كولدج — مسار دروس الكورس",
  },
  outputs: {
    heading: "اللي المنصة بتطلّعه لك",
    items: [
      { id: "exam", label: "امتحان من محاضرة" },
      { id: "receipt", label: "إيصال تسجيل" },
      { id: "plan", label: "خطة يوم الطالب" },
      { id: "report", label: "تقرير الأسبوع" },
      { id: "earnings", label: "كشف الأرباح" },
    ],
    exam: {
      title: "Quiz 2 — كشف القراصنة",
      course: "الدورة الكاملة في الأمن السيبراني",
      meta: "مولّد من المحاضرة 4 · 12 من 50 سؤال · صعوبة متوسطة",
      reviewed: "راجعه ريزو قبل النشر",
      questions: [
        {
          q: "أي هجوم بيخدع المستخدم إنه يكتب بياناته في موقع مزيّف؟",
          options: ["Phishing", "DDoS", "SQL Injection", "Brute force"],
          answer: 0,
          source: "المحاضرة 4 · 12:40",
        },
        {
          q: "إيه الهدف الأساسي من المصادقة الثنائية (2FA)؟",
          options: [
            "تسريع تسجيل الدخول",
            "إضافة طبقة تحقق تانية غير كلمة المرور",
            "تشفير الهارد ديسك",
          ],
          answer: 1,
          source: "المحاضرة 4 · 21:05",
        },
      ],
      grading: "التصحيح تلقائي",
    },
    receipt: {
      title: "تم التسجيل",
      course: "الدورة الكاملة في الأمن السيبراني",
      rows: [
        ["الطالب", "سارة محمود"],
        ["طريقة الدفع", "فوري"],
        ["رقم العملية", "FWR-2611-48201"],
        ["التاريخ", "5 ديسمبر 2026 · 9:14 م"],
      ],
      amountLabel: "المبلغ",
      amount: "600 ج.م",
      status: "اتسجلت في الكورس بعد 8 ثواني من الدفع",
      note: "من غير سكرين شوت، ومن غير تفعيل يدوي.",
    },
    plan: {
      title: "خطة اليوم",
      greeting: "يلا نذاكر يا سارة",
      focus: "ابدأ جلسة تركيز · 25 دقيقة",
      tasks: [
        ["3 بطاقات — Introduction", "مراجعة سريعة", "2 د"],
        ["أساسيات الأمن السيبراني", "تمرين على أضعف موضوع قبل Quiz 2", "3 د"],
        ["المحاضرة 5 — Social engineering", "كمّل من 14:20", "18 د"],
      ],
      readiness: "جاهزيتك لـ Quiz 2",
      readinessValue: "66%",
    },
    report: {
      title: "أسبوع 30 نوفمبر",
      line: "5 ساعات مذاكرة. 42 بطاقة. متوسط الإتقان 78%.",
      rows: [
        ["ساعات المذاكرة", "5:10"],
        ["بطاقات اتراجعت", "42"],
        ["أيام نشاط", "6 من 7"],
        ["نور اتكسب", "340"],
      ],
      weakest: "أضعف موضوع: Social engineering — راجعه قبل الامتحان.",
      league: "ترتيبك #3 في دوري الذهب",
    },
    earnings: {
      title: "أرباح نوفمبر",
      head: ["البند", "العدد", "السعر", "الإجمالي"],
      rows: [
        ["كورس الأمن السيبراني", "18", "600", "10,800"],
        ["بنك أسئلة Quiz 2", "25", "80", "2,000"],
        ["ملزمة المحاضرات", "12", "50", "600"],
      ],
      total: ["إجمالي المبيعات", "13,400 ج.م"],
      withdrawn: ["سحب على InstaPay", "− 10,000 ج.م"],
      balance: ["الرصيد المتاح", "3,400 ج.م"],
      note: "رسوم الدفع على الطالب، فسعرك بيوصلك كامل.",
    },
  },
  journey: {
    heading: "شهر أول على رايز",
    steps: [
      {
        lead: "في الأول،",
        body: "محاضراتك بتترفع والرفع شغال في الخلفية، وملازم الـPDF بتتحول لمذاكرة تفاعلية. فيه استيراد من رابط للمحتوى الموجود عندك، ولو محتاج، بننقل معاك بنفسنا.",
        shot: "control",
        alt: "استوديو الكورس — الرفع والاستيراد وإعدادات النشر",
      },
      {
        lead: "بعد ما المحتوى يدخل،",
        body: "المنصة بتفرّغ المحاضرة وبتطلّع منها لحد 50 سؤال بالصعوبة واللغة اللي تختارها. بتراجع كل سؤال قبل ما يوصل لطالب، وريزو بيراجع الامتحان كمان. والتصحيح تلقائي.",
        shot: "ai",
        alt: "توليد الأسئلة بالذكاء الاصطناعي في استوديو الامتحانات",
      },
      {
        lead: "يوم النشر،",
        body: "بتبعت لينك واحد. الطالب بيعمل حساب مجاني، بيدفع بفوري أو كارت أو محفظة، وبيتسجل في ثواني. ويذاكر من الويب أو تطبيق iOS أو Android.",
        shot: "store",
        alt: "صفحة كورس عامة بسعر حدده المحاضر",
      },
      {
        lead: "وآخر الشهر،",
        body: "لكل طالب صفحة فيها تقدمه وإتقانه وحضوره، فبتعرف مين محتاج كلمة منك قبل النتيجة. وأرباحك في لوحة واحدة، والسحب على حساب بنكي أو InstaPay أو فودافون كاش.",
        shot: "earnings",
        alt: "لوحة أرباح المحاضر",
      },
    ],
  },
  students: {
    heading: "طلابك بيذاكروا كل يوم",
    body: "كل طالب بيفتح المنصة يلاقي خطة يومه جاهزة، ومراجعة متباعدة بتثبّت المعلومة، ودوري أسبوعي بنقاط نور بيخلّي المذاكرة عادة. وحصصك اللايف في نفس المكان، فيها تصويت وسبورة.",
    tileLeague: "دوري أسبوعي",
    tileLeagueBody: "الترتيب بيتصفّر كل أسبوع، فكل طالب عنده فرصة.",
    tileApps: "ويب + iOS + Android",
    tileAppsBody: "عربي وEnglish بالكامل.",
    studentCta: "انت طالب؟ ابدأ حسابك",
    shotAlt: "الصفحة الرئيسية للطالب — خطة اليوم والدوري والحصص اللايف",
    mobileAlt: "صفحة انضمام الطالب على الموبايل",
  },
  publish: {
    heading: "انشر بشروطك",
    blocks: {
      price: {
        title: "السعر انت اللي بتحدده.",
        body: "لكل كورس وامتحان وملزمة سعر، وكوبونات بنسبتك ومدتك. رسوم الدفع على الطالب.",
        label: "سعر الكورس",
      },
      visibility: {
        title: "عام أو خاص بضغطة.",
        body: "الكورس العام بيظهر في صفحتك الموثّقة. الخاص محدش يوصله غير اللي معاه اللينك.",
        label: "الظهور",
        options: ["عام", "خاص"],
      },
      join: {
        title: "انت اللي بتقرر مين يدخل.",
        body: "دخول مباشر بعد الدفع، أو موافقة منك على كل طلب، أو بكود دعوة منك انت بس.",
        label: "طريقة الانضمام",
        options: ["بعد الدفع", "بموافقتي", "بكود دعوة"],
      },
      questions: {
        title: "وأسئلة التدريب من محاضراتك.",
        body: "اختار العدد واللغة، والمنصة تولّدها وانت تراجعها قبل ما تتنشر.",
        label: "عدد الأسئلة لكل محاضرة",
        langLabel: "لغة الأسئلة",
        langs: ["عربي", "English"],
      },
    },
    card: {
      course: "الدورة الكاملة في الأمن السيبراني",
      instructor: "د. يوسف حلمي",
      verified: "محاضر موثّق",
      stats: "24 درس · 11 ساعة فيديو",
      public: "عام",
      private: "خاص — باللينك بس",
      egp: "ج.م",
      cta: ["اشترك وادخل فورًا", "اطلب الانضمام", "ادخل بكود الدعوة"],
      code: "كود الدعوة",
      practice: (n: number, l: string) => `${n} سؤال تدريب لكل محاضرة · ${l}`,
      payWith: "فوري · كارت · InstaPay · محافظ",
    },
  },
  replaces: {
    heading: "مكان واحد بدل خمسة",
    columns: [
      {
        kind: "بيغنيك عن",
        names: [
          "جروب التليجرام",
          "استطلاعات التليجرام كامتحانات",
          "جوجل درايف",
          "سكرين شوت إيصال فوري",
          "أكواد بتتبعت يدوي",
          "منصة الكورسات القديمة",
        ],
      },
      {
        kind: "جوّه المنصة",
        names: [
          "فيديو محمي",
          "ملازم تفاعلية",
          "امتحانات بتصحيح تلقائي",
          "بطاقات ومراجعة متباعدة",
          "حصص لايف وسبورة",
          "رسائل ومجتمع للكورس",
          "شهادات برقم مسلسل",
        ],
      },
      {
        kind: "الدفع والسحب",
        names: ["فوري", "Paymob", "كروت بنكية", "InstaPay", "فودافون كاش", "تحويل بنكي"],
      },
      {
        kind: "متاحة على",
        names: ["الويب", "iOS", "Android", "عربي", "English"],
      },
    ],
  },
  faq: {
    heading: "قبل ما تسأل",
    items: [
      {
        q: "طلابي هيبقوا ملك المنصة؟",
        a: "لأ. طلابك بيدخلوا من لينكك وبيشوفوا محتواك انت. مش بنبعتلهم إعلانات، ولا بنعرض عليهم كورسات لمحاضرين تانيين.",
      },
      {
        q: "بكام؟",
        a: "التسجيل وتجهيز محتواك ببلاش تمامًا. رسوم الدفع على الطالب، وتفاصيل نسبة المنصة بنتكلم فيها معاك مباشرة.",
      },
      {
        q: "ولو جرّبت ومعجبنيش؟",
        a: "كل اللي بتجهزه بيفضل مسودة لحد ما تقرر تنشره. والديمو شغال من غير حساب أصلًا.",
      },
      {
        q: "ليه مفيش تحميل للفيديو؟",
        a: "عشان شغلك يفضل محمي. الطالب بيتفرّج جوّه المنصة من أي جهاز من أجهزته، وانت بتشوف الأجهزة اللي بيفتح منها.",
      },
      {
        q: "ولو وقفت في حاجة؟",
        a: "بتكلمنا واتساب أو تليجرام على طول، وبيرد عليك الناس اللي بتبني المنصة نفسها، مش بوت.",
      },
    ],
  },
  cta: {
    lines: ["كورسك كله", "في مكان واحد"],
    body: "بنفتح المرحلة الأولى لعدد محدود من المحاضرين، عشان نقف مع كل واحد في النقل والإعداد.",
    button: "احجز مكانك",
    demo: "أو جرّب الديمو من غير حساب",
  },
  footer: {
    cols: [
      { title: "رايز كولدج", items: ["منصة تدريس كاملة للمحاضر المستقل."] },
      { title: "المنصة", items: ["سجّل كمحاضر", "حساب طالب", "الديمو"] },
      { title: "رايز", items: ["رايز للمدارس"] },
      { title: "تواصل", items: ["support@raizlearn.com"] },
    ],
    legal: "© 2026 رايز. كل الحقوق محفوظة.",
  },
};

export type Dict = typeof ar;

const en: Dict = {
  meta: {
    title: "Raiz College — a complete teaching platform for independent instructors",
    description:
      "Video, exams, payments and student tracking in one place, under your name. Students pay and enrol on their own; your lecture becomes the exam.",
  },
  nav: {
    outputs: "Platform",
    journey: "Journey",
    publish: "Publish",
    faq: "Questions",
    cta: "Sign up to teach",
    lang: "ع",
    langLabel: "التبديل إلى العربية",
    menu: "Menu",
  },
  hero: {
    lines: ["Teach under", "your name"],
    sub: "A complete teaching platform for the independent university instructor: video, exams, payments and student tracking, in one place.",
    cta: "Sign up to teach, free",
    figure: "50",
    figureText: "questions from one lecture",
    shotAlt: "The Course Studio in Raiz College — a course's lesson path",
  },
  outputs: {
    heading: "What the platform makes for you",
    items: [
      { id: "exam", label: "An exam from a lecture" },
      { id: "receipt", label: "An enrolment receipt" },
      { id: "plan", label: "A student's day plan" },
      { id: "report", label: "The weekly report" },
      { id: "earnings", label: "An earnings statement" },
    ],
    exam: {
      title: "Quiz 2 — Hacker detection",
      course: "The complete cybersecurity course",
      meta: "Generated from lecture 4 · 12 of 50 questions · medium",
      reviewed: "Reviewed by Rizo before publishing",
      questions: [
        {
          q: "Which attack tricks a user into typing their details into a fake site?",
          options: ["Phishing", "DDoS", "SQL injection", "Brute force"],
          answer: 0,
          source: "Lecture 4 · 12:40",
        },
        {
          q: "What is the main purpose of two-factor authentication (2FA)?",
          options: [
            "Faster sign-in",
            "A second check besides the password",
            "Encrypting the hard drive",
          ],
          answer: 1,
          source: "Lecture 4 · 21:05",
        },
      ],
      grading: "Graded automatically",
    },
    receipt: {
      title: "Enrolled",
      course: "The complete cybersecurity course",
      rows: [
        ["Student", "Sara Mahmoud"],
        ["Paid with", "Fawry"],
        ["Reference", "FWR-2611-48201"],
        ["Date", "5 Dec 2026 · 9:14 pm"],
      ],
      amountLabel: "Amount",
      amount: "EGP 600",
      status: "Enrolled in the course 8 seconds after paying",
      note: "No screenshots, no manual activation.",
    },
    plan: {
      title: "Today's plan",
      greeting: "Let's study, Sara",
      focus: "Start a focus session · 25 min",
      tasks: [
        ["3 cards — Introduction", "Quick review", "2 min"],
        ["Cybersecurity basics", "Practice your weakest topic before Quiz 2", "3 min"],
        ["Lecture 5 — Social engineering", "Continue from 14:20", "18 min"],
      ],
      readiness: "Ready for Quiz 2",
      readinessValue: "66%",
    },
    report: {
      title: "Week of 30 November",
      line: "5 hours of study. 42 cards. Average mastery 78%.",
      rows: [
        ["Study time", "5:10"],
        ["Cards reviewed", "42"],
        ["Active days", "6 of 7"],
        ["Nour earned", "340"],
      ],
      weakest: "Weakest topic: Social engineering — review it before the exam.",
      league: "Rank #3 in the Gold league",
    },
    earnings: {
      title: "November earnings",
      head: ["Item", "Sold", "Price", "Total"],
      rows: [
        ["Cybersecurity course", "18", "600", "10,800"],
        ["Quiz 2 question bank", "25", "80", "2,000"],
        ["Lecture booklet", "12", "50", "600"],
      ],
      total: ["Total sales", "EGP 13,400"],
      withdrawn: ["Withdrawn to InstaPay", "− EGP 10,000"],
      balance: ["Available balance", "EGP 3,400"],
      note: "Payment fees are paid by the student, so your price reaches you in full.",
    },
  },
  journey: {
    heading: "Your first month on Raiz",
    steps: [
      {
        lead: "To begin,",
        body: "your lectures upload in the background, and PDF booklets become an interactive study layer. Import existing content from a link, and if you need it, we migrate it with you ourselves.",
        shot: "control",
        alt: "The Course Studio — uploads, imports and publishing settings",
      },
      {
        lead: "Once your content is in,",
        body: "the platform transcribes each lecture and writes up to 50 questions at the difficulty and language you choose. You review every question before a student sees it, and Rizo reviews the exam too. Grading is automatic.",
        shot: "ai",
        alt: "AI question generation inside the Exam Studio",
      },
      {
        lead: "On launch day,",
        body: "you send one link. A student makes a free account, pays with Fawry, a card or a wallet, and is enrolled in seconds. They study on the web or the iOS and Android apps.",
        shot: "store",
        alt: "A public course page priced by the instructor",
      },
      {
        lead: "By the end of the month,",
        body: "every student has a page with their progress, mastery and attendance, so you know who needs a word before results, not after. Earnings sit in one dashboard; withdraw to a bank, InstaPay or Vodafone Cash.",
        shot: "earnings",
        alt: "The instructor earnings dashboard",
      },
    ],
  },
  students: {
    heading: "Your students study every day",
    body: "Each student opens the platform to a ready day plan, spaced review that makes knowledge stick, and a weekly league with Nour points that turns practice into a habit. Your live classes run in the same place, with polls and a whiteboard.",
    tileLeague: "A weekly league",
    tileLeagueBody: "Rankings reset every week, so everyone has a chance.",
    tileApps: "Web + iOS + Android",
    tileAppsBody: "Fully Arabic and English.",
    studentCta: "A student? Create your account",
    shotAlt: "The student home — day plan, league and live classes",
    mobileAlt: "The student join page on mobile",
  },
  publish: {
    heading: "Publish on your terms",
    blocks: {
      price: {
        title: "You set the price.",
        body: "Every course, exam and booklet has its own price, with coupons at your rate and duration. Payment fees go to the student.",
        label: "Course price",
      },
      visibility: {
        title: "Public or private, one tap.",
        body: "A public course shows on your verified page. A private one is reachable only through your link.",
        label: "Visibility",
        options: ["Public", "Private"],
      },
      join: {
        title: "You decide who gets in.",
        body: "Straight in after paying, your approval on every request, or only with your own invite code.",
        label: "How students join",
        options: ["After paying", "With approval", "Invite code"],
      },
      questions: {
        title: "Practice comes from your lectures.",
        body: "Choose the count and the language; the platform writes them and you review before they go out.",
        label: "Questions per lecture",
        langLabel: "Question language",
        langs: ["Arabic", "English"],
      },
    },
    card: {
      course: "The complete cybersecurity course",
      instructor: "Dr. Youssef Helmy",
      verified: "Verified instructor",
      stats: "24 lessons · 11 hours of video",
      public: "Public",
      private: "Private — link only",
      egp: "EGP",
      cta: ["Enrol now", "Request to join", "Join with invite code"],
      code: "Invite code",
      practice: (n: number, l: string) => `${n} practice questions per lecture · ${l}`,
      payWith: "Fawry · card · InstaPay · wallets",
    },
  },
  replaces: {
    heading: "One place instead of five",
    columns: [
      {
        kind: "It replaces",
        names: [
          "The Telegram group",
          "Telegram polls as exams",
          "Google Drive",
          "Fawry receipt screenshots",
          "Codes sent by hand",
          "The old course platform",
        ],
      },
      {
        kind: "Inside",
        names: [
          "Protected video",
          "Interactive booklets",
          "Auto-graded exams",
          "Flashcards and spaced review",
          "Live classes and whiteboard",
          "Messages and course community",
          "Serial-numbered certificates",
        ],
      },
      {
        kind: "Pay and withdraw",
        names: ["Fawry", "Paymob", "Bank cards", "InstaPay", "Vodafone Cash", "Bank transfer"],
      },
      {
        kind: "Available on",
        names: ["Web", "iOS", "Android", "Arabic", "English"],
      },
    ],
  },
  faq: {
    heading: "Before you ask",
    items: [
      {
        q: "Will my students belong to the platform?",
        a: "No. They come in through your link and see your content. We send them no ads and market no other instructors to them.",
      },
      {
        q: "How much does it cost?",
        a: "Signing up and preparing your content is free. Payment fees are paid by the student, and we discuss the platform's share with you directly.",
      },
      {
        q: "What if I try it and don't like it?",
        a: "Everything you prepare stays a draft until you publish it. And the demo needs no account at all.",
      },
      {
        q: "Why can't students download videos?",
        a: "To keep your work protected. Students watch inside the platform from any of their devices, and you see which devices they use.",
      },
      {
        q: "And if I get stuck?",
        a: "Message us on WhatsApp or Telegram. The people building the platform answer you, not a bot.",
      },
    ],
  },
  cta: {
    lines: ["Your whole course,", "one place"],
    body: "We are opening the first phase to a limited number of instructors, so we can stand with each one through migration and setup.",
    button: "Reserve your seat",
    demo: "or try the demo without an account",
  },
  footer: {
    cols: [
      { title: "Raiz College", items: ["A complete teaching platform for the independent instructor."] },
      { title: "Platform", items: ["Sign up to teach", "Student account", "Demo"] },
      { title: "Raiz", items: ["Raiz for schools"] },
      { title: "Contact", items: ["support@raizlearn.com"] },
    ],
    legal: "© 2026 Raiz. All rights reserved.",
  },
};

export const DICT: Record<Lang, Dict> = { ar, en };
