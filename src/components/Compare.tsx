"use client";

import { Check, Minus } from "lucide-react";
import { useLang } from "./LangProvider";

/** Honest comparison: Raiz vs global course platforms vs the Telegram routine. */
export function Compare() {
  const { x } = useLang();
  const c = x.compare;

  const cell = (v: string, raiz: boolean) => {
    if (v === "yes")
      return (
        <span className={`inline-flex items-center gap-2 font-bold ${raiz ? "text-teal" : "text-ink-soft"}`}>
          <Check className="size-5" aria-hidden />
          {c.yes}
        </span>
      );
    if (v === "no")
      return (
        <span className="inline-flex items-center gap-2 text-muted">
          <Minus className="size-5" aria-hidden />
          {c.no}
        </span>
      );
    return <span className={raiz ? "font-bold text-teal" : "text-ink-soft"}>{v}</span>;
  };

  return (
    <section id="compare" className="frame scroll-mt-8 py-[clamp(120px,14vw,200px)]">
      <div className="grid12 gap-y-8">
        <h2 className="t-xl col-span-12 md:col-span-4" data-reveal>
          {c.heading}
        </h2>
        <div
          className="col-span-12 -mx-[var(--margin)] overflow-x-auto overflow-y-hidden px-[var(--margin)] md:col-span-12 md:mx-0 md:overflow-visible md:px-0"
          data-reveal
          style={{ "--i": 1 } as React.CSSProperties}
        >
          <table className="w-full min-w-[720px] border-collapse text-start text-[16px] md:text-[17px]">
            <thead>
              <tr>
                {c.cols.map((h, i) => (
                  <th
                    key={i}
                    scope="col"
                    className={`px-4 py-5 text-start align-bottom text-[17px] font-extrabold md:text-[19px] ${
                      i === 1 ? "bg-accent text-accent-ink" : "text-ink"
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r) => (
                <tr key={r[0]} className="border-b border-surface-2">
                  <th scope="row" className="w-[34%] px-4 py-4 text-start font-semibold text-ink">
                    {r[0]}
                  </th>
                  <td className="bg-surface px-4 py-4">{cell(r[1], true)}</td>
                  <td className="px-4 py-4">{cell(r[2], false)}</td>
                  <td className="px-4 py-4">{cell(r[3], false)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="t-sm mt-4 text-muted">{c.note}</p>
        </div>
      </div>
    </section>
  );
}
