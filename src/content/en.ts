import type { Dictionary } from "./dictionary";
import { brand } from "./school";

export const en: Dictionary = {
  locale: "en",
  dir: "ltr",
  path: "/en",
  otherLanguage: { locale: "ar", path: "/", name: "العربية", short: "ع" },
  meta: {
    title: `${brand.name} | One system for your whole school`,
    description:
      "One system that runs the whole school, from admissions and fees to attendance and parents. Made for private schools in Egypt, in Arabic and English.",
    openGraphLocale: "en_US",
  },
  common: {
    bookDemo: "Book a demo",
    seeHow: "See how it works",
    soon: "Soon",
  },
  nav: {
    label: "Page sections",
    open: "Open menu",
    close: "Close menu",
    links: {
      departments: "Departments",
      day: "Try it",
      packages: "Packages",
      start: "How to start",
      questions: "Questions",
    },
  },
  hero: {
    title: "One system for your whole school",
    text: "Admissions, fees, attendance and parents in one place, in Arabic and English. Made for private schools in Egypt.",
  },
  screens: {
    note: "Example screen",
    principal: {
      label:
        "Example screen for a school principal: attendance, fees, admissions and messages",
      school: "School name",
      title: "Today at school",
      sidebar: {
        home: "Home",
        admissions: "Admissions",
        fees: "Fees",
        timetable: "Timetable",
        records: "Records",
        messages: "Messages",
      },
      attendance: {
        title: "Attendance today",
        rows: [
          ["Grade 1 A", "26 of 28"],
          ["Grade 2 B", "30 of 30"],
          ["Grade 4 A", "27 of 29"],
        ],
        note: "4 alerts sent to parents",
      },
      fees: {
        title: "Fees",
        first: "First instalment",
        second: "Second instalment",
        paid: "Paid",
        late: "Late",
        note: "Reminder sent for the second",
      },
      admissions: {
        title: "Applications",
        rows: ["Checking documents", "Waiting for approval", "Accepted"],
        note: "2 are waiting for you",
      },
      messages: {
        title: "Messages",
        items: ["Absent: doctor's visit", "First instalment receipt sent"],
      },
      timetable: {
        title: "Timetable",
        rows: [
          ["Period 1", "Maths"],
          ["Period 2", "Science"],
          ["Period 3", "Arabic"],
        ],
      },
      records: {
        title: "Records",
        rows: ["Files missing documents", "Vaccinations to check"],
      },
    },
    parent: {
      label:
        "Example screen of the parent app: an absence alert, an invoice and a message",
      title: "Parent app",
      absence: {
        title: "Absent today",
        text: "The student was not in the first period.",
        button: "Send the reason",
      },
      fees: {
        title: "Second instalment",
        status: "Status",
        value: "Not paid yet",
        button: "Pay now",
      },
      message: {
        title: "Message from the school",
        text: "Books can be collected on Sunday.",
      },
    },
  },
  problem: {
    title: "Say goodbye to paper, Excel and scattered systems",
    before: "Today",
    after: "With one system",
    rows: [
      {
        before: "The same data is typed again and again",
        after: "Typed once, and each department sees its part",
      },
      {
        before: "Finance follows up fees by hand",
        after: "An invoice, then a reminder, then a receipt",
      },
      {
        before: "Parents call the school to ask",
        after: "Parents find everything in one app",
      },
      {
        before: "A different system for each department",
        after: "One system, in Arabic and English",
      },
    ],
    papers: {
      forms: {
        titles: ["Admission form", "Finance sheet", "Clinic card"],
        label: "Student name",
        name: "Mariam Ahmed",
      },
      sheet: {
        file: "fees - final 2.xlsx",
        columns: ["Student", "Inst. 1", "Inst. 2"],
        rows: [
          ["Youssef", "paid", "?"],
          ["Sara", "paid", "paid"],
          ["Omar", "call him", ""],
          ["Laila", "paid", "??"],
        ],
      },
      notes: [
        "Youssef's parent called: did he arrive?",
        "Sara's parent asks when the instalment is due",
      ],
      passwords: {
        title: "Passwords",
        rows: ["Admissions", "Accounting", "Grades site", "Fingerprint"],
      },
    },
  },
  departments: {
    title: "Nine departments open the same file",
    file: {
      title: "Student file",
      student: "Mariam Ahmed",
      class: "Grade 1 A",
    },
    text: "Choose a department to see what it does, and what it sees in the student file. Anything marked {soon} comes after the first release.",
    items: {
      admissions: {
        name: "Admissions",
        features: {
          apply: "Online application",
          documents: "Birth certificate and vaccination checks",
          tracking: "Application tracking",
          placement: "Placing students in classes",
        },
        record: [
          ["Application", "Accepted"],
          ["Birth certificate", "Checked"],
          ["Vaccinations", "Complete"],
        ],
      },
      finance: {
        name: "Finance",
        features: {
          fees: "Fees per grade, within the ministry's limit",
          invoices: "Instalments, invoices and receipts",
          payment: "Card, Fawry, bank or cash",
          reminders: "Reminders for late payments",
        },
        record: [
          ["First instalment", "Paid"],
          ["Second instalment", "Due Sunday"],
          ["Last receipt", "Sent to parent"],
        ],
      },
      academics: {
        name: "Academics",
        features: {
          timetable: "Timetable",
          attendance: "Class attendance",
          homework: "Homework and grades",
          reports: "Student reports",
        },
        record: [
          ["Attendance today", "Present"],
          ["Period 1", "Maths"],
          ["Homework", "For each subject", "soon"],
        ],
      },
      management: {
        name: "Senior management",
        features: {
          messages: "Messages to parents",
          analytics: "School reports and analytics",
          meetings: "Staff meetings and tasks",
          surveys: "Surveys",
        },
        record: [
          ["Last message", "Book collection day"],
          ["Admission approval", "Approved"],
          ["Grade report", "Every month", "soon"],
        ],
      },
      care: {
        name: "Student care",
        features: {
          record: "Student record",
          health: "Health record, clinic visits",
          behaviour: "Behaviour tracking",
          plans: "Support plans",
        },
        record: [
          ["Family details", "Complete"],
          ["Clinic visits", "In one record", "soon"],
          ["Behaviour", "With the class leader", "soon"],
        ],
      },
      it: {
        name: "IT",
        features: {
          permissions: "Permissions by job",
          backup: "Daily backup",
          languages: "Arabic and English",
          links: "Ministry, IB and Teams links",
        },
        record: [
          ["Who sees this file", "By job"],
          ["Last backup", "Today"],
          ["File language", "Arabic and English"],
        ],
      },
      hr: {
        name: "Human resources",
        features: {
          records: "Staff records",
          leave: "Leave and working hours",
          payroll: "Payroll, tax and insurance",
          reviews: "Reviews and training",
        },
        record: [
          ["Class leader", "Mona Samy"],
          ["Maths teacher", "Karim Adel"],
          ["Leave", "With a substitute", "soon"],
        ],
      },
      security: {
        name: "Security",
        features: {
          visitors: "Visitor registration",
          pickup: "Student pickup approved by the parent",
          log: "Entry and exit log",
          drills: "Civil protection drills",
        },
        record: [
          ["Who collects", "Father or mother", "soon"],
          ["Entry", "7:40", "soon"],
          ["Exit", "2:15", "soon"],
        ],
      },
      operations: {
        name: "Operations",
        features: {
          maintenance: "Maintenance reports",
          rooms: "Room booking",
          events: "Events and trips",
          canteen: "Canteen orders",
        },
        record: [
          ["Next trip", "Egyptian Museum", "soon"],
          ["Canteen order", "Lunch", "soon"],
          ["Activity room", "Booked", "soon"],
        ],
      },
    },
  },
  day: {
    title: "Try a day at school",
    text: "You are the teacher, and you are the parent. Tap and see what reaches each person.",
    choose: "Choose a moment",
    stories: [
      {
        title: "A student is absent",
        steps: [
          { who: "Teacher", what: "Records the class attendance." },
          { who: "Parent", what: "Gets an absence alert at once." },
          { who: "Parent", what: "Sends the reason from the app." },
          { who: "Class leader", what: "Reviews the reason." },
        ],
      },
      {
        title: "An instalment is due",
        steps: [
          { who: "Finance", what: "Sets the fees and instalments." },
          { who: "Parent", what: "Receives the invoice." },
          {
            who: "Parent",
            what: "Pays by card, Fawry or at the school, and gets the receipt.",
          },
          { who: "The system", what: "Sends a reminder if payment is late." },
        ],
      },
    ],
    restart: "Start again",
    parentApp: "Parent app",
    absence: {
      register: "Attendance register",
      class: "Grade 1 A, period 1",
      students: [
        "Mariam Ahmed",
        "Youssef Ali",
        "Sara Mahmoud",
        "Omar Khaled",
        "Laila Hassan",
      ],
      present: "Present",
      absent: "Absent",
      idle: "Tap a student in the register to mark them absent.",
      alertTitle: "Absent today",
      alert: "{name} was not in the first period.",
      askReason: "What is the reason?",
      reasons: ["Illness", "Doctor's visit", "Family matter"],
      reasonSent: "The school has the reason",
      leader: "Class leader: a reason has arrived",
      review: "Review it",
      reviewed: "Reviewed",
    },
    fees: {
      title: "Second instalment",
      rows: [
        ["Student", "Youssef Ali"],
        ["Class", "Grade 1 A"],
        ["Due", "Next Sunday"],
      ],
      status: "Status",
      statuses: {
        draft: "Not sent yet",
        sent: "Waiting for payment",
        late: "Late",
        paid: "Paid",
      },
      send: "Send the invoice",
      passDate: "What if the date passes?",
      idle: "Send the invoice and it reaches the parent.",
      invoice: "New invoice",
      invoiceText: "Second instalment for Youssef Ali, due next Sunday.",
      reminder: "Second instalment reminder",
      reminderText: "The due date has passed. The system sent this by itself.",
      payWith: "Pay with",
      methods: ["Card", "Fawry", "At the school"],
      receipt: "Payment receipt",
      receiptText: "Second instalment paid. Method: {method}.",
    },
  },
  roles: {
    title: "Each person sees what matters to them",
    items: {
      owner: {
        who: "School owner and principal",
        title: "The whole school in one place",
        features: {
          fees: "Fees paid and fees overdue",
          approval: "Final approval on admissions",
          messages: "Messages to every parent",
        },
      },
      teacher: {
        who: "Teacher",
        title: "Attendance is recorded once",
        features: {
          timetable: "Timetable and classes at hand",
          alert: "Parents are alerted automatically",
          lessons: "Lessons, homework, grades",
        },
      },
      parent: {
        who: "Parent",
        title: "Everything in one app",
        features: {
          alert: "Absence alerts at once",
          payments: "Invoices, payments and receipts",
          messages: "Messages from the school",
        },
      },
    },
    screens: {
      owner: {
        title: "Instalments this month",
        paid: "Paid",
        late: "Late",
        grades: [
          ["Grade 1", 48, 52],
          ["Grade 2", 41, 50],
          ["Grade 3", 45, 47],
          ["Grade 4", 30, 44],
        ],
        count: "{paid} of {total}",
        waiting: "Waiting for your approval",
        requests: [
          ["Omar Khaled", "Grade 1"],
          ["Laila Hassan", "Grade 3"],
        ],
        approve: "Approve",
      },
      teacher: {
        title: "Classes today",
        lessons: [
          ["1", "Maths, 1 A", "Attendance done"],
          ["2", "Maths, 2 B", ""],
          ["3", "Preparation", ""],
          ["4", "Maths, 1 C", ""],
        ],
        now: "Record attendance",
      },
      parent: {
        title: "Youssef Ali",
        items: [
          { title: "Present today", text: "Recorded in the first period." },
          { title: "First instalment receipt", text: "Arrived today." },
          { title: "From the school", text: "Collect the books on Sunday." },
        ],
      },
    },
  },
  ai: {
    soon: "Coming soon, after a pilot",
    title: "Two assistants, one lesson",
    text: "With AI, the teacher prepares the lesson, the student studies from it, and the teacher sees where the class got stuck.",
    parts: [
      {
        title: "The teacher prepares and approves",
        text: "The teacher assistant prepares lessons and exams, and suggests a first marking.",
        never: "It never approves a grade without the teacher.",
      },
      {
        title: "The student studies that same lesson",
        text: "The study assistant explains, summarises and makes practice tests, from this lesson and not the open internet.",
        never: "It never does the homework for the student.",
      },
      {
        title: "The teacher knows before the next class",
        text: "The system shows where the class got stuck, and the assistant prepares a short review.",
      },
    ],
    lesson: {
      title: "Adding fractions",
      parts: ["Reading a fraction", "Common denominators", "Adding the tops"],
      status: "Draft from the assistant",
      approve: "Approve the lesson",
    },
    chat: {
      student: "Solve question 4 for me",
      assistant:
        "I won't solve it for you, but let's start together. What is the smallest number that both 3 and 4 divide into?",
      reply: "12",
    },
    gaps: {
      title: "Where did the class get stuck?",
      rows: [
        ["Reading a fraction", 26],
        ["Common denominators", 13],
        ["Adding the tops", 21],
      ],
      total: 28,
      count: "{number} of {total}",
      review: "A review of common denominators is ready",
    },
    safety: [
      "Written consent from a parent before first use, for students under 15",
      "Teachers can see the conversations and turn the assistant off during exams",
      "Each student has credits that renew every month",
    ],
  },
  packages: {
    title: "Start with Basic, add what you need",
    text: "Each package includes the one before it.",
    names: { basic: "Basic", advanced: "Advanced", complete: "Complete" },
    fit: {
      basic: "For a school leaving paper and Excel",
      advanced: "For a school that follows learning and students",
      complete: "For a school that runs everything from one place",
    },
    launch: {
      basic: "Launches first",
      advanced: "Launches second",
      complete: "Launches third",
    },
    adds: {
      advanced: "Everything in Basic, plus:",
      complete: "Everything in Advanced, plus:",
    },
    afterPilot: "(after the pilot)",
    compare: "Compare the packages in detail",
    included: "Included",
    notIncluded: "Not included",
    groups: {
      operations: "School operations",
      people: "Students and parents",
      service: "Support and training",
    },
    rows: {
      records: "Student, staff and family records",
      admissions: "Admissions and enrolment",
      fees: "Fees and invoices",
      timetable: "Timetable and attendance",
      events: "Events and trips",
      health: "Health record and clinic visits",
      staff: "Human resources, leave and working hours",
      safety: "Visitors, safety and drills",
      rooms: "Rooms and maintenance",
      gates: "Links to gate devices and cards",
      parentApp: "Parent app and messages",
      onlinePayment: "Attendance tracking and online fee payment",
      learning: "Lessons, homework, grades and reports",
      care: "Student care and behaviour tracking",
      meetings: "Parent meetings and surveys",
      pickup: "Student pickup approved by the parent",
      canteen: "Canteen orders and cashless payment",
      teacherAssistant: "AI teacher assistant",
      studyAssistant: "AI study assistant",
      support: "Support",
      training: "Training",
    },
    values: {
      studyAssistant: {
        advanced: "100 credits a month",
        complete: "200 credits a month",
      },
      support: {
        basic: "Messages in working hours",
        advanced: "Messages and phone",
        complete: "Phone and a dedicated contact",
      },
      training: {
        basic: "Online",
        advanced: "Online and one visit",
        complete: "A visit for each department",
      },
    },
    inEvery: {
      title: "In every package",
      items: [
        "Hosting and a daily backup",
        "Data protection and permissions by job",
        "Every new update",
        "Arabic and English in every part",
        "Any number of staff and parents",
      ],
    },
    addOn: {
      title: "Optional add-on: student coding lab",
      text: "Students build websites and games in the browser.",
    },
  },
  start: {
    title: "From the first meeting to the first day",
    text: "Start now for the {year} school year. The Basic package launches first.",
    school: "The school",
    team: "The {brand} team",
    steps: [
      {
        name: "First meeting",
        school: "Explains its needs and current systems",
        team: "Checks the size of the school and what fits it",
      },
      {
        name: "Demo",
        school: "Tries cases from its own day",
        team: "Shows the parts that matter to it",
      },
      {
        name: "Contract",
        school: "Chooses a package and signs",
        team: "Agrees the details and the start date",
      },
      {
        name: "School setup",
        school: "Confirms departments, jobs and approvals",
        team: "Prepares the settings, logo and users",
      },
      {
        name: "Data transfer",
        school: "Sends student, staff and fee records",
        team: "Checks the records and imports them",
      },
      {
        name: "Training",
        school: "Staff and parents learn the basics",
        team: "Trains each job on its own work",
      },
      {
        name: "First day",
        school: "Starts with the basic parts",
        team: "Stays close in the first weeks",
      },
    ],
  },
  data: {
    title: "Your school's data stays with your school",
    items: [
      {
        title: "The school owns its data",
        text: "Every record in the system belongs to the school.",
      },
      {
        title: "We never sell the data",
        text: "And we never use it for adverts.",
      },
      {
        title: "Records leave with the school",
        text: "If the school leaves, it gets all its records in Excel and PDF.",
      },
      {
        title: "Each person sees what their job needs",
        text: "And every access to the data is logged.",
      },
    ],
    export: {
      title: "All school records",
      files: [
        ["Students and families", "Excel"],
        ["Fees and receipts", "Excel"],
        ["Attendance", "Excel"],
        ["Admission files", "PDF"],
      ],
      button: "Download all records",
    },
  },
  questions: {
    title: "Questions before you start",
    items: [
      {
        q: "When can we start?",
        a: "We are preparing schools now for the {year} school year. Basic launches first, then Advanced, then Complete.",
      },
      {
        q: "Can we start small?",
        a: "Yes. Start with Basic, then add more when you need it.",
      },
      {
        q: "Do you move our current data?",
        a: "Yes. The school sends its records, we check and import them, and the school reviews them before the first day.",
      },
      {
        q: "Who owns the data?",
        a: "The school. If it leaves the system, it gets its records in Excel and PDF.",
      },
      {
        q: "Is the system in Arabic?",
        a: "Yes. Every part is in both Arabic and English.",
      },
      {
        q: "How do parents pay school fees?",
        a: "By card, Fawry, bank transfer or cash at the school. The receipt arrives in the app.",
      },
    ],
  },
  demo: {
    title: "Get your school ready for the next school year",
    text: "We try cases from your school's day with you, and plan the steps before the {year} school year begins.",
    fields: {
      name: "Name",
      job: "Your job at the school",
      school: "School name",
      schoolType: "School type",
      governorate: "Governorate",
      studentCount: "Number of students",
      phone: "Mobile or WhatsApp number",
      email: "Email (optional)",
    },
    choose: "Choose",
    jobs: {
      owner: "School owner",
      principal: "School principal",
      administration: "Administrative manager",
      other: "Another job",
    },
    schoolTypes: {
      arabic: "Arabic",
      language: "Language",
      international: "International",
      mixed: "More than one type",
    },
    governorates: {
      cairo: "Cairo",
      giza: "Giza",
      alexandria: "Alexandria",
      qalyubia: "Qalyubia",
      sharqia: "Sharqia",
      dakahlia: "Dakahlia",
      gharbia: "Gharbia",
      monufia: "Monufia",
      beheira: "Beheira",
      "kafr-el-sheikh": "Kafr El Sheikh",
      damietta: "Damietta",
      "port-said": "Port Said",
      ismailia: "Ismailia",
      suez: "Suez",
      "north-sinai": "North Sinai",
      "south-sinai": "South Sinai",
      faiyum: "Faiyum",
      "beni-suef": "Beni Suef",
      minya: "Minya",
      asyut: "Asyut",
      sohag: "Sohag",
      qena: "Qena",
      luxor: "Luxor",
      aswan: "Aswan",
      "red-sea": "Red Sea",
      "new-valley": "New Valley",
      matrouh: "Matrouh",
    },
    sending: "Sending",
    sent: "We received your request. We will contact you to set a time.",
    failed:
      "The request did not go through. Check your connection and try again.",
    notConnected:
      "We are not taking requests yet. Your details were not sent or saved.",
  },
  footer: {
    text: "One system that runs the whole school, from admissions and fees to attendance and parents.",
    label: "Page links",
    rights: "All rights reserved.",
  },
};
