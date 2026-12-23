import type { Metadata } from "next";
import type { Dictionary } from "@/content/dictionary";
import { Ai } from "./Ai";
import { DataPrinciples } from "./DataPrinciples";
import { Day } from "./Day";
import { DemoForm } from "./DemoForm";
import { Departments } from "./Departments";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Nav } from "./Nav";
import { Packages } from "./Packages";
import { Problem } from "./Problem";
import { Questions } from "./Questions";
import { Roles } from "./Roles";
import { Start } from "./Start";

/** The whole page, in the language of the dictionary it gets. */
export function Landing({ t }: { t: Dictionary }) {
  const { common } = t;
  return (
    <div id="top">
      <Nav t={t.nav} common={common} otherLanguage={t.otherLanguage} />
      <main>
        <Hero t={t} />
        <Problem t={t.problem} />
        <Day t={t.day} note={t.screens.note} />
        <Departments t={t.departments} soon={common.soon} />
        <Roles t={t.roles} soon={common.soon} note={t.screens.note} />
        <Ai t={t.ai} />
        <Packages t={t.packages} common={common} />
        <Start t={t.start} />
        <DataPrinciples t={t.data} />
        <Questions t={t.questions} />
        <DemoForm t={t.demo} bookDemo={common.bookDemo} />
      </main>
      <Footer t={t} />
    </div>
  );
}

// Vercel sets this at build time. Search engines need full language links.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export function landingMetadata({ meta, path }: Dictionary): Metadata {
  const { title, description, openGraphLocale } = meta;
  return {
    metadataBase: host ? new URL(`https://${host}`) : null,
    title,
    description,
    alternates: {
      canonical: path,
      languages: { ar: "/", en: "/en", "x-default": "/" },
    },
    openGraph: { title, description, type: "website", locale: openGraphLocale },
  };
}
