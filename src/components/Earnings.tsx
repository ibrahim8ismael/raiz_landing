"use client";

import { useId, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { LINKS } from "@/lib/content";
import { useLang } from "./LangProvider";

/** Semester earnings calculator in EGP (the instructor moves the numbers). */
export function Earnings() {
  const { x, lang } = useLang();
  const e = x.earnings;
  const [courses, setCourses] = useState(2);
  const [students, setStudents] = useState(120);
  const [price, setPrice] = useState(600);
  const ids = { c: useId(), s: useId(), p: useId() };

  const total = courses * students * price;
  const fmt = (n: number) => n.toLocaleString("en-US");
  const money = (n: number) => (lang === "ar" ? `${fmt(n)} ${e.egp}` : `${e.egp} ${fmt(n)}`);

  const sliders = [
    { id: ids.c, label: e.courses, value: courses, set: setCourses, min: 1, max: 8, step: 1, show: fmt(courses) },
    { id: ids.s, label: e.students, value: students, set: setStudents, min: 10, max: 1000, step: 10, show: fmt(students) },
    { id: ids.p, label: e.price, value: price, set: setPrice, min: 50, max: 3000, step: 50, show: money(price) },
  ];

  return (
    <section id="earnings" className="frame scroll-mt-8 pt-[clamp(120px,14vw,200px)]">
      <div className="grid12 gap-y-10">
        <div className="col-span-12 md:col-span-5">
          <h2 className="t-xl" data-reveal>
            {e.heading}
          </h2>
          <p className="t-md mt-4 text-ink-soft" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            {e.sub}
          </p>
          <div className="mt-10 space-y-8">
            {sliders.map((s, i) => (
              <div key={s.id} data-reveal style={{ "--i": i + 2 } as React.CSSProperties}>
                <label htmlFor={s.id} className="flex items-baseline justify-between gap-4 text-[17px] font-bold">
                  <span>{s.label}</span>
                  <span className="latin text-[22px] font-black text-accent">{s.show}</span>
                </label>
                <input
                  id={s.id}
                  type="range"
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={s.value}
                  onChange={(ev) => s.set(Number(ev.target.value))}
                />
              </div>
            ))}
          </div>
        </div>

        <div
          className="col-span-12 flex flex-col justify-between bg-surface-2 p-6 md:col-span-6 md:col-start-7 md:p-12"
          data-reveal
          style={{ "--i": 1 } as React.CSSProperties}
        >
          <div aria-live="polite">
            <p className="t-md font-bold text-ink-soft">{e.totalLabel}</p>
            <p className="latin mt-3 text-[clamp(44px,6.4vw,104px)] leading-none font-black tracking-tight text-ink">
              {money(total)}
            </p>
            <p className="t-md mt-4 text-ink-soft">{e.perMonth(money(Math.round(total / 4)))}</p>
          </div>
          <ul className="mt-10 space-y-4">
            {e.notes.map((n) => (
              <li key={n} className="border-s-4 border-teal ps-4 text-[17px] leading-relaxed text-ink">
                {n}
              </li>
            ))}
          </ul>
          <a href={LINKS.instructorSignup} className="btn mt-10 self-start">
            {e.cta}
            <ArrowLeft className="arrow size-5" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
