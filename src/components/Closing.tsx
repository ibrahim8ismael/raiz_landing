"use client";

import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { LINKS } from "@/lib/content";
import { BOOK_CALL } from "@/lib/content-v2";
import { useLang } from "./LangProvider";

export function Replaces() {
  const r = useLang().t.replaces;
  return (
    <section className="frame py-[clamp(120px,12vw,180px)]">
      <div className="grid12 gap-y-8">
        <h2 className="t-lg col-span-12 md:col-span-3" data-reveal>
          {r.heading}
        </h2>
        <div className="col-span-12 columns-2 gap-x-5 md:col-span-8 md:col-start-5 md:columns-4 md:gap-x-8">
          {r.columns.map((col, ci) => (
            <ul
              key={col.kind}
              className="mb-8 break-inside-avoid-column text-[17px] leading-[1.5] md:mb-0 md:break-after-column md:text-[21px]"
              data-reveal
              style={{ "--i": ci } as React.CSSProperties}
            >
              <li className="text-muted">{col.kind}</li>
              {col.names.map((n) => (
                <li key={n} className={ci === 0 ? "text-ink-soft line-through decoration-coral decoration-2" : "text-ink"}>
                  {n}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const f = useLang().x.faq;
  return (
    <section id="faq" className="scroll-mt-0">
      <div className="frame flex h-[30svh] items-end bg-accent pb-8 text-accent-ink md:h-[40svh] md:pb-12">
        <h2 className="text-[13vw] leading-[0.95] font-black tracking-tight md:text-[7vw]" data-reveal>
          {f.heading}
        </h2>
      </div>
      {f.items.map((it, i) => (
        <div key={it.q} className={i % 2 === 0 ? "bg-bg" : "bg-surface-2"}>
          <div className="frame grid12 gap-y-3 py-8 md:py-14">
            <h3 className="col-span-12 text-[22px] leading-snug font-extrabold md:col-span-5 md:text-[clamp(24px,2.1vw,32px)]" data-reveal>
              {it.q}
            </h3>
            <p className="t-md col-span-12 text-ink md:col-span-6 md:col-start-7" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              {it.a}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}

export function Cta() {
  const c = useLang().x.cta;
  return (
    <section className="frame relative z-10 flex min-h-[80svh] flex-col justify-between bg-ink pt-[clamp(72px,10vw,140px)] pb-10 text-bg md:min-h-[90svh]">
      <h2 className="text-[15vw] leading-[0.95] font-black tracking-tight md:text-[9vw]" data-reveal>
        <span className="block">{c.lines[0]}</span>
        <span className="block">{c.lines[1]}</span>
      </h2>
      <div className="grid12 mt-16 items-end gap-y-6">
        <div className="col-span-12 md:col-span-5" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          <p className="text-[17px] leading-relaxed font-semibold md:text-[20px]">{c.body}</p>
          <a href={LINKS.demo} className="link mt-3 inline-block text-[16px] font-bold text-[#3a4352]">
            {c.demo}
          </a>
        </div>
        <div className="col-span-12 md:col-span-3 md:col-start-10 md:justify-self-end" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
          <a href={LINKS.instructorSignup} className="btn w-full md:w-auto">
            {c.button}
            <ArrowLeft className="arrow size-5" aria-hidden />
          </a>
          <a href={BOOK_CALL} className="link mt-4 flex min-h-11 items-center justify-center text-[17px] font-bold md:justify-end">
            {c.button2}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const f = useLang().t.footer;
  const hrefs: Record<string, string>[] = [
    {},
    { 0: LINKS.instructorSignup, 1: LINKS.studentSignup, 2: LINKS.demo },
    { 0: LINKS.k12 },
    { 0: LINKS.email },
  ];
  return (
    <footer className="frame sticky bottom-0 z-0 grid min-h-svh grid-rows-[auto_1fr_auto] bg-ink pt-[160px] text-bg">
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-12">
        {f.cols.map((col, ci) => (
          <ul key={col.title} className="t-sm md:col-span-3 md:text-[16px]">
            <li className="font-extrabold">{col.title}</li>
            {col.items.map((it, ii) => {
              const href = hrefs[ci][ii];
              return (
                <li key={it} className="mt-1 text-[#3a4352]">
                  {href ? (
                    <a href={href} className="link">
                      {it}
                    </a>
                  ) : (
                    it
                  )}
                </li>
              );
            })}
          </ul>
        ))}
      </div>
      <div />
      <div className="pb-6">
        <Image
          src="/brand/logo-full-black.png"
          alt="Raiz"
          width={1024}
          height={700}
          className="h-auto max-h-[52svh] w-auto max-w-full"
        />
        <p className="mt-5 text-[13px] text-[#3a4352]">{f.legal}</p>
      </div>
    </footer>
  );
}
