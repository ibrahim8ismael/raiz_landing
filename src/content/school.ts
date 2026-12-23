/**
 * Facts that are the same in every language: what each package includes and
 * what is not in the first release. The words live in ar.ts and en.ts.
 * A "coming soon" mark is only ever written here.
 */

/** Change the public name and logo here only. */
export const brand = {
  name: "Raiz",
  logoBlack: "/brand/raiz-wordmark-black.svg",
  logoWhite: "/brand/raiz-wordmark-white.svg",
  outline: "/brand/raiz-outline.svg",
  copyrightYear: 2026,
};

/**
 * Where the demo form posts its JSON. While this is null the form tells the
 * visitor that nothing was sent.
 */
export const demoFormEndpoint: string | null = null;

export const schoolYear = "2027/2028";

/** Sections in the navigation, in page order */
export const sections = [
  "day",
  "departments",
  "packages",
  "start",
  "questions",
] as const;
export type SectionId = (typeof sections)[number];

/* ------------------------------- Packages ------------------------------- */

/** In launch order. Each one includes everything in the one before it. */
export const packages = ["basic", "advanced", "complete"] as const;
export type PackageId = (typeof packages)[number];

/** Anything outside the first release is marked as coming soon. */
export const firstRelease: PackageId = "basic";

type PackageRow = {
  id: string;
  /** The first package that has it. Later packages have it too. */
  from: PackageId;
  /** Released only after the pilot */
  afterPilot?: true;
  /** The dictionaries hold a text for each package instead of a check mark */
  hasValues?: true;
};

export const packageGroups = [
  {
    id: "operations",
    rows: [
      { id: "records", from: "basic" },
      { id: "admissions", from: "basic" },
      { id: "fees", from: "basic" },
      { id: "timetable", from: "basic" },
      { id: "events", from: "advanced" },
      { id: "health", from: "advanced" },
      { id: "staff", from: "complete" },
      { id: "safety", from: "complete" },
      { id: "rooms", from: "complete" },
      { id: "gates", from: "complete" },
    ],
  },
  {
    id: "people",
    rows: [
      { id: "parentApp", from: "basic" },
      { id: "onlinePayment", from: "basic" },
      { id: "learning", from: "advanced" },
      { id: "care", from: "advanced" },
      { id: "meetings", from: "advanced" },
      { id: "pickup", from: "complete" },
      { id: "canteen", from: "complete" },
      { id: "teacherAssistant", from: "advanced", afterPilot: true },
      {
        id: "studyAssistant",
        from: "advanced",
        afterPilot: true,
        hasValues: true,
      },
    ],
  },
  {
    id: "service",
    rows: [
      { id: "support", from: "basic", hasValues: true },
      { id: "training", from: "basic", hasValues: true },
    ],
  },
] as const satisfies readonly { id: string; rows: readonly PackageRow[] }[];

export type PackageGroupId = (typeof packageGroups)[number]["id"];
type Row = (typeof packageGroups)[number]["rows"][number];
export type RowId = Row["id"];
export type RowWithValuesId = Extract<Row, { hasValues: true }>["id"];

export function packageHas(id: PackageId, row: PackageRow): boolean {
  return packages.indexOf(id) >= packages.indexOf(row.from);
}

/** What a package adds to the one before it. */
export function addedIn(id: PackageId) {
  return packageGroups
    .filter((group) => group.id !== "service")
    .flatMap((group): (PackageRow & { id: RowId })[] => [...group.rows])
    .filter((row) => row.from === id);
}

/* ------------------------- Departments and roles ------------------------ */

type FeatureList = readonly {
  id: string;
  features: readonly { id: string; soon?: true }[];
}[];

/** Paper colours used for the file tabs */
export type Tone = "sky" | "yellow" | "green" | "peach" | "blue";

export const departments = [
  {
    id: "admissions",
    tone: "sky",
    features: [
      { id: "apply" },
      { id: "documents" },
      { id: "tracking" },
      { id: "placement" },
    ],
  },
  {
    id: "finance",
    tone: "yellow",
    features: [
      { id: "fees" },
      { id: "invoices" },
      { id: "payment" },
      { id: "reminders" },
    ],
  },
  {
    id: "academics",
    tone: "green",
    features: [
      { id: "timetable" },
      { id: "attendance" },
      { id: "homework", soon: true },
      { id: "reports", soon: true },
    ],
  },
  {
    id: "management",
    tone: "peach",
    features: [
      { id: "messages" },
      { id: "analytics", soon: true },
      { id: "meetings", soon: true },
      { id: "surveys", soon: true },
    ],
  },
  {
    id: "care",
    tone: "blue",
    features: [
      { id: "record" },
      { id: "health", soon: true },
      { id: "behaviour", soon: true },
      { id: "plans", soon: true },
    ],
  },
  {
    id: "it",
    tone: "sky",
    features: [
      { id: "permissions" },
      { id: "backup" },
      { id: "languages" },
      { id: "links", soon: true },
    ],
  },
  {
    id: "hr",
    tone: "yellow",
    features: [
      { id: "records" },
      { id: "leave", soon: true },
      { id: "payroll", soon: true },
      { id: "reviews", soon: true },
    ],
  },
  {
    id: "security",
    tone: "green",
    features: [
      { id: "visitors", soon: true },
      { id: "pickup", soon: true },
      { id: "log", soon: true },
      { id: "drills", soon: true },
    ],
  },
  {
    id: "operations",
    tone: "peach",
    features: [
      { id: "maintenance", soon: true },
      { id: "rooms", soon: true },
      { id: "events", soon: true },
      { id: "canteen", soon: true },
    ],
  },
] as const satisfies readonly (FeatureList[number] & { tone: Tone })[];
export type Department = (typeof departments)[number];
export type DepartmentId = Department["id"];

export const roles = [
  {
    id: "owner",
    features: [{ id: "fees" }, { id: "approval" }, { id: "messages" }],
  },
  {
    id: "teacher",
    features: [
      { id: "timetable" },
      { id: "alert" },
      { id: "lessons", soon: true },
    ],
  },
  {
    id: "parent",
    features: [{ id: "alert" }, { id: "payments" }, { id: "messages" }],
  },
] as const satisfies FeatureList;
export type Role = (typeof roles)[number];
export type RoleId = Role["id"];

/* ------------------------------- Demo form ------------------------------ */

/** The form sends these ids, so answers are the same from both languages. */
export const jobs = ["owner", "principal", "administration", "other"] as const;

export const schoolTypes = [
  "arabic",
  "language",
  "international",
  "mixed",
] as const;

export const governorates = [
  "cairo",
  "giza",
  "alexandria",
  "qalyubia",
  "sharqia",
  "dakahlia",
  "gharbia",
  "monufia",
  "beheira",
  "kafr-el-sheikh",
  "damietta",
  "port-said",
  "ismailia",
  "suez",
  "north-sinai",
  "south-sinai",
  "faiyum",
  "beni-suef",
  "minya",
  "asyut",
  "sohag",
  "qena",
  "luxor",
  "aswan",
  "red-sea",
  "new-valley",
  "matrouh",
] as const;
