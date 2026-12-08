"use client";

import Image from "next/image";
import {
  ArrowLeft,
  Award,
  Bot,
  Check,
  ChartLine,
  CodeXml,
  CreditCard,
  GraduationCap,
  Languages,
  Plus,
  Presentation,
  Radio,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import { useLang } from "@/components/LangProvider";
import { URLS } from "@/lib/content-v3";
import { Rail } from "./Rail";
import { PayLogo } from "./Payments";

/* Tints that cycle through card rows */
const TINTS = [
  "bg-[#fff4dc] text-[#9a6a0c]",
  "bg-[#e3f4ec] text-[#14794a]",
  "bg-[#e6edfb] text-[#22489a]",
  "bg-[#fde8e4] text-[#b4432f]",
  "bg-[#efe8fb] text-[#5b3aa6]",
  "bg-[#e2f3f6] text-[#16707f]",
];

/* ---------- Who teaches (teachers carousel) ---------- */
const WHO_ICONS = [
  GraduationCap,
  Users,
  Award,
  Languages,
  CodeXml,
  Presentation,
];

export function WhoTeaches() {
  const { c } = useLang();
  return (
    <Rail title={c.who.title} sub={c.who.sub}>
      {c.who.items.map((it, i) => {
        const Icon = WHO_ICONS[i];
        return (
          <article
            key={it.t}
            data-reveal
            style={{ "--i": i } as React.CSSProperties}
            className="lift border-line flex w-[240px] flex-col rounded-2xl border bg-white p-6 md:w-[260px]"
          >
            <span
              className={`tile grid size-14 place-items-center rounded-2xl ${TINTS[i % TINTS.length]}`}
            >
              <Icon size={26} aria-hidden />
            </span>
            <h3 className="mt-5 text-[19px] font-extrabold">{it.t}</h3>
            <p className="text-muted mt-1.5 text-[15px] leading-relaxed">
              {it.d}
            </p>
          </article>
        );
      })}
    </Rail>
  );
}

/* ---------- Demo banner (second promo banner) ---------- */
export function DemoBanner() {
  const { c } = useLang();
  const d = c.demoBanner;
  return (
    <section className="wrap pb-16 md:pb-20">
      <div
        data-reveal
        className="bg-gold text-gold-ink flex flex-col items-start gap-6 rounded-[24px] px-7 py-9 md:flex-row md:items-center md:justify-between md:px-12"
      >
        <div className="flex items-center gap-5">
          <Image
            src="/brand/rizo.png"
            alt=""
            width={640}
            height={640}
            className="bob hidden size-20 shrink-0 rounded-full border-4 border-white/60 object-cover sm:block"
          />
          <div>
            <h2 className="text-[clamp(22px,2.4vw,30px)] leading-snug font-extrabold">
              {d.title}
            </h2>
            <p className="mt-1 text-[16px] opacity-80">{d.sub}</p>
          </div>
        </div>
        <a href={URLS.demo} className="btn btn-navy shrink-0">
          {d.cta}
          <ArrowLeft size={18} className="fwd" aria-hidden />
        </a>
      </div>
    </section>
  );
}

/* ---------- What is Raiz College (5 cards) ---------- */
const WHAT_ICONS = [ShieldCheck, Sparkles, CreditCard, Radio, ChartLine];

export function WhatIs() {
  const { c } = useLang();
  const w = c.what;
  return (
    <section id="features" className="bg-soft py-16 md:py-24">
      <div className="wrap">
        <div data-reveal className="mx-auto max-w-[720px] text-center">
          <h2 className="h-sec">{w.title}</h2>
          <p className="text-muted mt-3 text-[17px]">{w.sub}</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {w.items.map((it, i) => {
            const Icon = WHAT_ICONS[i];
            return (
              <article
                key={it.t}
                data-reveal
                style={{ "--i": i } as React.CSSProperties}
                className="lift flex gap-4 rounded-2xl bg-white p-5 shadow-[0_1px_0_var(--line)] sm:block sm:p-6 sm:last:col-span-2 lg:last:col-span-1"
              >
                <span
                  className={`tile grid size-12 shrink-0 place-items-center rounded-xl ${TINTS[i]}`}
                >
                  <Icon size={24} aria-hidden />
                </span>
                <div>
                  <h3 className="text-[18px] leading-snug font-extrabold sm:mt-5">
                    {it.t}
                  </h3>
                  <p className="text-muted mt-1 text-[15px] leading-relaxed sm:mt-2">
                    {it.d}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Tools carousel (the course carousel slot) ---------- */
const SHOTS: Record<string, string> = {
  control: "/shots/control.webp",
  ai: "/shots/ai.webp",
  store: "/shots/earnings.webp",
  earnings: "/shots/demo-store.webp",
  hero: "/shots/hero.webp",
};

export function Tools() {
  const { c } = useLang();
  const t = c.tools;
  return (
    <Rail
      id="tools"
      title={t.title}
      action={
        <a
          href={URLS.signup}
          className="text-navy hidden text-[15px] font-bold underline-offset-4 hover:underline sm:inline"
        >
          {t.all}
        </a>
      }
    >
      {t.items.map((it, i) => (
        <article
          key={it.t}
          data-reveal
          style={{ "--i": i } as React.CSSProperties}
          className="lift border-line flex w-[300px] flex-col overflow-hidden rounded-2xl border bg-white md:w-[400px]"
        >
          <div className="bg-navy aspect-[16/10] overflow-hidden">
            <Image
              src={SHOTS[it.shot]}
              alt=""
              width={2560}
              height={1600}
              sizes="400px"
              className="zoom size-full object-cover object-top"
            />
          </div>
          <div className="flex flex-1 flex-col p-5 md:p-6">
            <h3 className="text-[19px] font-extrabold">{it.t}</h3>
            <p className="text-muted mt-1.5 text-[15px] leading-relaxed">
              {it.d}
            </p>
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              {it.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-soft text-muted rounded-full px-3 py-1 text-[13px] font-bold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </Rail>
  );
}

/* ---------- Team (door-to-door slot) ---------- */
const TEAM_ICONS = [Truck, Bot, null, Wallet];

export function Team() {
  const { c } = useLang();
  const t = c.team;
  return (
    <section className="bg-navy py-16 text-white md:py-24">
      <div className="wrap">
        <h2 data-reveal className="h-sec max-w-[680px]">
          {t.title}
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((it, i) => {
            const Icon = TEAM_ICONS[i] ?? Truck;
            return (
              <article
                key={it.t}
                data-reveal
                style={{ "--i": i } as React.CSSProperties}
                className="lift hover:border-gold/40 flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:block sm:p-6"
              >
                {i === 2 ? (
                  // Support card shows the real WhatsApp and Telegram marks
                  <span className="tile flex w-12 shrink-0 flex-col items-center justify-center gap-1.5 self-start rounded-xl bg-white py-2.5 sm:inline-flex sm:h-12 sm:w-auto sm:flex-row sm:gap-2.5 sm:px-3 sm:py-0">
                    <Image
                      src="/brand/social/whatsapp.svg"
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                      className="size-6"
                    />
                    <Image
                      src="/brand/social/telegram.svg"
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                      className="size-6"
                    />
                  </span>
                ) : (
                  <span className="tile bg-gold text-gold-ink grid size-12 shrink-0 place-items-center rounded-xl">
                    <Icon size={24} aria-hidden />
                  </span>
                )}
                <div>
                  <h3 className="text-[18px] font-extrabold sm:mt-5">{it.t}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/70 sm:mt-2">
                    {it.d}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- What students get ---------- */
export function Students() {
  const { c } = useLang();
  const s = c.students;
  return (
    <section className="wrap py-16 md:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div data-reveal>
          <h2 className="h-sec">{s.title}</h2>
          <p className="text-muted mt-3 text-[17px]">{s.sub}</p>
          <ul className="mt-7 flex flex-col gap-3.5">
            {s.items.map((it) => (
              <li
                key={it}
                className="flex items-start gap-3 text-[16.5px] font-semibold"
              >
                <span className="bg-green/12 text-green mt-0.5 grid size-6 shrink-0 place-items-center rounded-full">
                  <Check size={15} strokeWidth={3} aria-hidden />
                </span>
                {it}
              </li>
            ))}
          </ul>
        </div>
        <div
          data-reveal
          style={{ "--i": 1 } as React.CSSProperties}
          className="relative pb-10 md:pb-14 ltr:pr-10 md:ltr:pr-16 rtl:pl-10 md:rtl:pl-16"
        >
          <div className="border-line shadow-navy/10 overflow-hidden rounded-2xl border shadow-xl">
            <Image
              src="/shots/students.webp"
              alt={s.shotAlt}
              width={2560}
              height={1600}
              sizes="(min-width:1024px) 640px, 90vw"
              className="h-auto w-full"
            />
          </div>
          <div className="float border-navy absolute bottom-0 w-[28%] max-w-[170px] overflow-hidden rounded-[22px] border-[5px] shadow-2xl ltr:right-0 rtl:left-0">
            <Image
              src="/shots/mobile-join.webp"
              alt={s.mobileAlt}
              width={1125}
              height={2436}
              sizes="170px"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Subjects: two marquee rows ---------- */
function MarqueeRow({
  items,
  reverse,
}: {
  items: string[];
  reverse?: boolean;
}) {
  // The track runs LTR for the loop maths; each chip keeps the page direction.
  const { lang } = useLang();
  const dir = lang === "ar" ? "rtl" : "ltr";
  const chip =
    "shrink-0 rounded-xl bg-white px-5 py-3.5 text-[15.5px] font-bold shadow-[0_1px_0_var(--line)]";
  return (
    <div className="marquee" dir="ltr">
      <div className={`marquee-track ${reverse ? "rev" : ""}`}>
        <ul className="flex gap-3">
          {items.map((s) => (
            <li key={s} dir={dir} className={chip}>
              {s}
            </li>
          ))}
        </ul>
        {/* Duplicate for a seamless loop; hidden from screen readers */}
        <ul className="marquee-dup flex gap-3" aria-hidden>
          {items.map((s) => (
            <li key={s} dir={dir} className={chip}>
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Subjects() {
  const { c } = useLang();
  const all = c.subjects.items;
  const half = Math.ceil(all.length / 2);
  return (
    <section className="bg-soft py-16 md:py-20">
      <h2 data-reveal className="h-sec wrap text-center">
        {c.subjects.title}
      </h2>
      <div
        data-reveal
        className="mx-auto mt-10 flex max-w-[1400px] flex-col gap-3"
      >
        <MarqueeRow items={all.slice(0, half)} />
        <MarqueeRow items={all.slice(half)} reverse />
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export function Faq() {
  const { c } = useLang();
  return (
    <section id="faq" className="wrap py-16 md:py-24">
      <div className="mx-auto max-w-[860px]">
        <h2 data-reveal className="h-sec text-center">
          {c.faq.title}
        </h2>
        <div className="mt-10 flex flex-col gap-3">
          {c.faq.items.map((f) => (
            <details
              key={f.q}
              data-reveal
              className="group border-line open:bg-soft rounded-2xl border bg-white"
            >
              <summary className="flex items-center justify-between gap-4 px-6 py-5 text-[17px] font-extrabold">
                {f.q}
                <span className="faq-icon bg-soft grid size-8 shrink-0 place-items-center rounded-full group-open:bg-white">
                  <Plus size={18} aria-hidden />
                </span>
              </summary>
              <p className="text-muted px-6 pb-6 text-[16px] leading-relaxed">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Closing CTA band ---------- */
export function CtaBand() {
  const { c } = useLang();
  const t = c.cta;
  return (
    <section className="wrap py-16 md:py-24">
      <div
        data-reveal
        className="bg-navy relative overflow-hidden rounded-[28px] px-7 py-12 text-center text-white md:px-12 md:py-16"
      >
        <div
          aria-hidden
          className="glow bg-gold/10 pointer-events-none absolute -bottom-48 left-1/2 size-[560px] -translate-x-1/2 rounded-full blur-3xl"
        />
        <div className="relative">
          <h2 className="h-sec mx-auto max-w-[720px] text-balance">
            {t.title}
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[17px] text-white/75">
            {t.sub}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={URLS.signup} className="btn btn-gold">
              {t.button}
              <ArrowLeft size={18} className="fwd" aria-hidden />
            </a>
            <a href={URLS.call} className="btn btn-ghost-light">
              {t.button2}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  const { c } = useLang();
  const f = c.footer;
  return (
    <footer className="border-line bg-soft border-t">
      <div className="wrap grid grid-cols-2 gap-x-4 gap-y-10 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)] md:py-14">
        <div className="col-span-2 md:col-span-1">
          <Image
            src="/brand/logo-full-black.png"
            alt="Raiz"
            width={1024}
            height={700}
            className="h-14 w-auto"
          />
          <p className="text-muted mt-4 max-w-[300px] text-[15px]">{f.about}</p>
        </div>
        {f.cols.map((col, ci) => (
          <div
            key={col.title}
            className={
              ci === f.cols.length - 1 ? "col-span-2 md:col-span-1" : ""
            }
          >
            <h3 className="text-[15px] font-extrabold">{col.title}</h3>
            <ul className="text-muted mt-4 flex flex-col gap-2.5 text-[15px]">
              {col.links.map(([label, key]) => (
                <li key={label}>
                  <a
                    href={URLS[key as keyof typeof URLS]}
                    className="hover:text-ink"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap border-line flex flex-col gap-5 border-t py-7 md:flex-row md:items-center md:justify-between">
        <div className="grid grid-cols-3 items-center gap-2 sm:flex sm:flex-wrap">
          <span className="text-muted col-span-3 me-2 text-[14px] font-bold">
            {f.pay}
          </span>
          {f.payments.map((p, i) => (
            <span
              key={p}
              className="border-line grid h-10 min-w-[76px] place-items-center rounded-lg border bg-white px-3"
            >
              <PayLogo i={i} small />
            </span>
          ))}
        </div>
        <p className="text-muted text-[14px]">{f.legal}</p>
      </div>
    </footer>
  );
}
