import type {
  Department,
  DepartmentId,
  governorates,
  jobs,
  PackageGroupId,
  PackageId,
  Role,
  RoleId,
  RowId,
  RowWithValuesId,
  schoolTypes,
  SectionId,
} from "./school";

export type Locale = "ar" | "en";

type FeaturesOf<Item extends { features: readonly { id: string }[] }> = Record<
  Item["features"][number]["id"],
  string
>;

type TitleAndText = { title: string; text: string };
type BeforeAfter = { before: string; after: string };
type Story = { title: string; steps: { who: string; what: string }[] };
type AiPart = { title: string; text: string; never?: string };

/**
 * Every language has to provide all of this, or the build fails.
 * Text may hold {placeholders}, filled with `fill`.
 */
export type Dictionary = {
  locale: Locale;
  dir: "rtl" | "ltr";
  path: string;
  /** Link to the same page in the other language, written in that language */
  otherLanguage: { locale: Locale; path: string; name: string; short: string };
  meta: { title: string; description: string; openGraphLocale: string };
  common: {
    bookDemo: string;
    seeHow: string;
    soon: string;
  };
  nav: {
    label: string;
    open: string;
    close: string;
    links: Record<SectionId, string>;
  };
  hero: TitleAndText;
  screens: {
    note: string;
    principal: {
      label: string;
      school: string;
      title: string;
      sidebar: Record<
        "home" | "admissions" | "fees" | "timetable" | "records" | "messages",
        string
      >;
      attendance: {
        title: string;
        rows: [name: string, value: string][];
        note: string;
      };
      fees: {
        title: string;
        first: string;
        second: string;
        paid: string;
        late: string;
        note: string;
      };
      admissions: { title: string; rows: string[]; note: string };
      messages: { title: string; items: string[] };
      timetable: { title: string; rows: [name: string, value: string][] };
      records: { title: string; rows: string[] };
    };
    parent: {
      label: string;
      title: string;
      absence: { title: string; text: string; button: string };
      fees: { title: string; status: string; value: string; button: string };
      message: TitleAndText;
    };
  };
  problem: {
    title: string;
    before: string;
    after: string;
    rows: [BeforeAfter, BeforeAfter, BeforeAfter, BeforeAfter];
    /** What is written on the four piles of paper, in the same order */
    papers: {
      forms: { titles: [string, string, string]; label: string; name: string };
      sheet: { file: string; columns: string[]; rows: string[][] };
      notes: [string, string];
      passwords: { title: string; rows: string[] };
    };
  };
  departments: {
    title: string;
    /** {soon} becomes the "coming soon" mark */
    text: string;
    /** The student whose file every department opens */
    file: { title: string; student: string; class: string };
    items: {
      [Id in DepartmentId]: {
        name: string;
        features: FeaturesOf<Extract<Department, { id: Id }>>;
        /** What this department sees in the file. Third value: coming soon. */
        record: [label: string, value: string, soon?: "soon"][];
      };
    };
  };
  day: TitleAndText & {
    choose: string;
    stories: [Story, Story];
    restart: string;
    parentApp: string;
    absence: {
      register: string;
      class: string;
      students: string[];
      present: string;
      absent: string;
      idle: string;
      alertTitle: string;
      /** {name} is the student */
      alert: string;
      askReason: string;
      reasons: string[];
      reasonSent: string;
      leader: string;
      review: string;
      reviewed: string;
    };
    fees: {
      title: string;
      rows: [label: string, value: string][];
      status: string;
      statuses: Record<"draft" | "sent" | "late" | "paid", string>;
      send: string;
      passDate: string;
      idle: string;
      invoice: string;
      invoiceText: string;
      reminder: string;
      reminderText: string;
      payWith: string;
      methods: string[];
      receipt: string;
      /** {method} is how the parent paid */
      receiptText: string;
    };
  };
  roles: {
    title: string;
    items: {
      [Id in RoleId]: {
        who: string;
        title: string;
        features: FeaturesOf<Extract<Role, { id: Id }>>;
      };
    };
    screens: {
      owner: {
        title: string;
        paid: string;
        late: string;
        grades: [name: string, paid: number, total: number][];
        count: string;
        waiting: string;
        requests: [name: string, grade: string][];
        approve: string;
      };
      teacher: {
        title: string;
        lessons: [period: string, name: string, status: string][];
        now: string;
      };
      parent: { title: string; items: TitleAndText[] };
    };
  };
  ai: TitleAndText & {
    soon: string;
    parts: [AiPart, AiPart, AiPart];
    lesson: { title: string; parts: string[]; status: string; approve: string };
    chat: { student: string; assistant: string; reply: string };
    gaps: {
      title: string;
      rows: [name: string, understood: number][];
      total: number;
      count: string;
      review: string;
    };
    safety: string[];
  };
  packages: {
    title: string;
    text: string;
    names: Record<PackageId, string>;
    fit: Record<PackageId, string>;
    launch: Record<PackageId, string>;
    adds: Record<Exclude<PackageId, "basic">, string>;
    afterPilot: string;
    compare: string;
    included: string;
    notIncluded: string;
    groups: Record<PackageGroupId, string>;
    rows: Record<RowId, string>;
    values: Record<RowWithValuesId, Partial<Record<PackageId, string>>>;
    inEvery: { title: string; items: string[] };
    addOn: TitleAndText;
  };
  start: TitleAndText & {
    school: string;
    team: string;
    steps: { name: string; school: string; team: string }[];
  };
  data: {
    title: string;
    items: TitleAndText[];
    export: {
      title: string;
      files: [name: string, format: string][];
      button: string;
    };
  };
  questions: {
    title: string;
    /** {year} is the school year */
    items: { q: string; a: string }[];
  };
  demo: TitleAndText & {
    fields: Record<
      | "name"
      | "job"
      | "school"
      | "schoolType"
      | "governorate"
      | "studentCount"
      | "phone"
      | "email",
      string
    >;
    choose: string;
    jobs: Record<(typeof jobs)[number], string>;
    schoolTypes: Record<(typeof schoolTypes)[number], string>;
    governorates: Record<(typeof governorates)[number], string>;
    sending: string;
    sent: string;
    failed: string;
    notConnected: string;
  };
  footer: { text: string; label: string; rights: string };
};

/** Replaces {name} in a text with the given value. */
export function fill(
  text: string,
  values: Record<string, string | number>,
): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
