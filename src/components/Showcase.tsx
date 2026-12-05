"use client";

import { useState } from "react";
import { Check, Timer, ShieldCheck } from "lucide-react";
import { useLang } from "./LangProvider";

type Id = "exam" | "receipt" | "plan" | "report" | "earnings";

const WIDTH: Record<Id, number> = {
  exam: 560,
  receipt: 340,
  plan: 480,
  report: 440,
  earnings: 560,
};

export function Showcase() {
  const { t } = useLang();
  const o = t.outputs;
  const [sel, setSel] = useState<Id>("exam");

  return (
    <section id="outputs" className="frame scroll-mt-8 pt-[clamp(96px,14vw,200px)]">
      <div className="grid12 gap-y-8">
        <div className="col-span-12 md:col-span-5">
          <h2 className="t-lg text-ink" data-reveal>
            {o.heading}
          </h2>
          <ul
            className="-mx-[var(--margin)] mt-6 flex snap-x gap-6 overflow-x-auto px-[var(--margin)] pb-2 md:mx-0 md:mt-10 md:block md:overflow-visible md:px-0"
            role="tablist"
            aria-label={o.heading}
          >
            {o.items.map((it, i) => {
              const active = sel === it.id;
              return (
                <li key={it.id} className="shrink-0 snap-start" data-reveal style={{ "--i": i + 1 } as React.CSSProperties}>
                  <button
                    role="tab"
                    aria-selected={active}
                    aria-controls="output-stage"
                    onClick={() => setSel(it.id as Id)}
                    className={`block py-1 text-start text-[22px] leading-[1.25] font-extrabold transition-colors duration-200 md:text-[clamp(32px,3.4vw,54px)] md:leading-[1.2] ${
                      active ? "text-ink" : "text-muted/70 hover:text-ink-soft"
                    }`}
                  >
                    {it.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div
          id="output-stage"
          role="tabpanel"
          className="relative col-span-12 -mx-[var(--margin)] h-[70svh] overflow-hidden bg-surface-2 md:col-span-7 md:mx-0 md:h-[88svh]"
          data-reveal
          style={{ "--i": 2 } as React.CSSProperties}
        >
          <div
            key={sel}
            data-ui
            className="sheet-enter absolute top-4 start-4 bg-paper text-paper-ink md:top-[72px] md:start-16"
            style={{ width: WIDTH[sel] }}
          >
            {sel === "exam" && <ExamSheet />}
            {sel === "receipt" && <ReceiptSheet />}
            {sel === "plan" && <PlanSheet />}
            {sel === "report" && <ReportSheet />}
            {sel === "earnings" && <EarningsSheet />}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExamSheet() {
  const { t: { outputs: { exam: e } }, lang } = useLang();
  return (
    <div className="p-8 pb-24">
      <p className="text-[13px] font-semibold text-paper-soft">{e.course}</p>
      <h3 className="mt-1 text-[24px] leading-tight font-extrabold">{e.title}</h3>
      <p className="mt-2 text-[13px] text-paper-soft">{e.meta}</p>
      <p className="mt-4 inline-flex items-center gap-2 bg-[#e6f6f2] px-3 py-1.5 text-[13px] font-bold text-[#17715f]">
        <ShieldCheck className="size-4" aria-hidden />
        {e.reviewed}
      </p>
      <ol className="mt-6 space-y-6">
        {e.questions.map((q, i) => (
          <li key={i} className="border-t border-[#dfe3ec] pt-5">
            <p className="text-[16px] leading-snug font-bold">
              {i + 1}. {q.q}
            </p>
            <ul className="mt-3 space-y-2">
              {q.options.map((op, j) => {
                const right = j === q.answer;
                return (
                  <li
                    key={j}
                    className={`flex items-center justify-between border px-3 py-2 text-[15px] ${
                      right ? "border-[#54c8b1] bg-[#e6f6f2] font-bold" : "border-[#dfe3ec]"
                    }`}
                  >
                    <span>{op}</span>
                    {right && <Check className="size-4 text-[#17715f]" aria-label={lang === "ar" ? "الإجابة الصحيحة" : "Correct answer"} />}
                  </li>
                );
              })}
            </ul>
            <p className="mt-2 text-[13px] text-paper-soft">{q.source}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-[13px] font-bold text-paper-soft">{e.grading}</p>
    </div>
  );
}

function ReceiptSheet() {
  const r = useLang().t.outputs.receipt;
  return (
    <div className="p-7 pb-20">
      <div className="flex size-11 items-center justify-center bg-[#54c8b1] text-white">
        <Check className="size-6" aria-hidden />
      </div>
      <h3 className="mt-4 text-[24px] font-extrabold">{r.title}</h3>
      <p className="text-[15px] text-paper-soft">{r.course}</p>
      <dl className="mt-6 space-y-3 border-y border-dashed border-[#cdd2df] py-5 text-[14px]">
        {r.rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4">
            <dt className="text-paper-soft">{k}</dt>
            <dd className="text-end font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 flex items-baseline justify-between">
        <span className="text-[14px] text-paper-soft">{r.amountLabel}</span>
        <span className="text-[26px] font-black">{r.amount}</span>
      </div>
      <p className="mt-6 bg-[#e6f6f2] p-3 text-[14px] font-bold text-[#17715f]">{r.status}</p>
      <p className="mt-3 text-[13px] text-paper-soft">{r.note}</p>
    </div>
  );
}

function PlanSheet() {
  const p = useLang().t.outputs.plan;
  return (
    <div className="p-7 pb-20">
      <p className="text-[13px] font-semibold text-paper-soft">{p.greeting}</p>
      <h3 className="text-[24px] font-extrabold">{p.title}</h3>
      <div className="mt-5 flex items-center justify-between bg-[#e8b250] px-4 py-3 text-[#1a1204]">
        <span className="text-[15px] font-extrabold">{p.focus}</span>
        <Timer className="size-5" aria-hidden />
      </div>
      <ul className="mt-5 space-y-3">
        {p.tasks.map(([title, sub, dur]) => (
          <li key={title} className="flex items-start justify-between gap-4 border border-[#dfe3ec] p-4">
            <div>
              <p className="text-[15px] leading-snug font-bold">{title}</p>
              <p className="mt-1 text-[13px] text-paper-soft">{sub}</p>
            </div>
            <span className="shrink-0 text-[13px] font-bold text-paper-soft">{dur}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <div className="flex justify-between text-[14px] font-bold">
          <span>{p.readiness}</span>
          <span className="latin">{p.readinessValue}</span>
        </div>
        <div className="mt-2 h-2 bg-[#dfe3ec]">
          <div className="h-full bg-[#54c8b1]" style={{ width: p.readinessValue }} />
        </div>
      </div>
    </div>
  );
}

function ReportSheet() {
  const r = useLang().t.outputs.report;
  return (
    <div className="p-7 pb-20">
      <h3 className="text-[24px] font-extrabold">{r.title}</h3>
      <p className="mt-2 text-[15px] leading-snug">{r.line}</p>
      <dl className="mt-5 grid grid-cols-2 gap-px bg-[#dfe3ec]">
        {r.rows.map(([k, v]) => (
          <div key={k} className="bg-paper p-4">
            <dt className="text-[13px] text-paper-soft">{k}</dt>
            <dd className="latin mt-1 text-[26px] font-black">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 border-s-4 border-[#f47c6e] ps-3 text-[14px] font-bold">{r.weakest}</p>
      <p className="mt-4 text-[13px] text-paper-soft">{r.league}</p>
    </div>
  );
}

function EarningsSheet() {
  const e = useLang().t.outputs.earnings;
  return (
    <div className="p-8 pb-24">
      <h3 className="text-[24px] font-extrabold">{e.title}</h3>
      <table className="mt-5 w-full text-[14px]">
        <thead>
          <tr className="border-b border-[#cdd2df] text-paper-soft">
            {e.head.map((h, i) => (
              <th key={h} className={`py-2 font-semibold ${i === 0 ? "text-start" : "text-end"}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {e.rows.map((row) => (
            <tr key={row[0]} className="border-b border-[#dfe3ec]">
              {row.map((c, i) => (
                <td key={i} className={`py-3 ${i === 0 ? "text-start font-semibold" : "latin text-end"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="mt-5 space-y-2 text-[15px]">
        {[e.total, e.withdrawn].map(([k, v]) => (
          <div key={k} className="flex justify-between">
            <dt className="text-paper-soft">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
        <div className="flex justify-between border-t-2 border-[#0f1623] pt-3 text-[18px] font-black">
          <dt>{e.balance[0]}</dt>
          <dd>{e.balance[1]}</dd>
        </div>
      </dl>
      <p className="mt-5 text-[13px] text-paper-soft">{e.note}</p>
    </div>
  );
}
