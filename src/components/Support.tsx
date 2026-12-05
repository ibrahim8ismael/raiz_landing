"use client";

import { useLang } from "./LangProvider";

/** "More than hosting" + the three steps to start, on a full-bleed coral field. */
export function Support() {
  const { x } = useLang();
  const s = x.support;
  return (
    <section className="bg-coral text-[#2a0c07]">
      <div className="frame grid12 gap-y-14 py-[clamp(80px,10vw,140px)]">
        <div className="col-span-12 md:col-span-6">
          <h2 className="t-xl" data-reveal>
            {s.heading}
          </h2>
          <dl className="mt-10 space-y-8">
            {s.items.map(([title, body], i) => (
              <div key={title} data-reveal style={{ "--i": i + 1 } as React.CSSProperties}>
                <dt className="t-lg">{title}</dt>
                <dd className="t-md mt-1 font-semibold">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="col-span-12 bg-[#2a0c07] p-6 text-ink md:col-span-5 md:col-start-8 md:self-start md:p-10">
          <h3 className="t-lg" data-reveal>
            {s.startHeading}
          </h3>
          <ol className="mt-8 space-y-8">
            {s.steps.map(([title, body], i) => (
              <li
                key={title}
                className="grid grid-cols-[56px_1fr] items-start gap-4"
                data-reveal
                style={{ "--i": i + 1 } as React.CSSProperties}
              >
                <span className="latin text-[44px] leading-none font-black text-coral" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <p className="text-[20px] font-extrabold">{title}</p>
                  <p className="t-md mt-1 text-ink-soft">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
