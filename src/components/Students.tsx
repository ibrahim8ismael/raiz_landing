"use client";

import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { LINKS } from "@/lib/content";
import { useLang } from "./LangProvider";

/** Full-bleed colour page with a gutterless mosaic of the student product. */
export function Students() {
  const { t } = useLang();
  const s = t.students;
  return (
    <section className="mt-[clamp(120px,14vw,200px)] bg-teal text-[#062019]">
      <div className="frame grid12 gap-y-6 py-[clamp(72px,9vw,128px)]">
        <h2 className="t-xl col-span-12 md:col-span-4" data-reveal>
          {s.heading}
        </h2>
        <div className="col-span-12 md:col-span-6 md:col-start-6">
          <p className="t-md font-semibold" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            {s.body}
          </p>
          <a
            href={LINKS.studentSignup}
            className="link mt-6 inline-flex items-center gap-2 text-[18px] font-extrabold"
            data-reveal
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {s.studentCta}
            <ArrowLeft className="size-5 ltr:-scale-x-100" aria-hidden />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 md:h-[78svh] md:grid-cols-4 md:grid-rows-2">
        <div className="col-span-2 row-span-2 overflow-hidden bg-surface md:col-span-3">
          <Image
            src="/shots/students.webp"
            alt={s.shotAlt}
            width={2560}
            height={1600}
            sizes="(min-width: 768px) 75vw, 100vw"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="aspect-square overflow-hidden bg-surface md:aspect-auto">
          <Image
            src="/shots/mobile-join.webp"
            alt={s.mobileAlt}
            width={1125}
            height={2436}
            sizes="(min-width: 768px) 25vw, 50vw"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="flex aspect-square flex-col justify-end bg-bg p-5 text-ink md:aspect-auto md:p-8">
          <p className="t-lg">{s.tileLeague}</p>
          <p className="t-sm mt-2 text-ink-soft">{s.tileLeagueBody}</p>
          <p className="t-lg mt-6 text-accent">{s.tileApps}</p>
          <p className="t-sm mt-2 text-ink-soft">{s.tileAppsBody}</p>
        </div>
      </div>
    </section>
  );
}
