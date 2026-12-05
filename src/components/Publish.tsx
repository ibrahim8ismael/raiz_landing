"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { BadgeCheck, Lock, Globe, KeyRound } from "lucide-react";
import { useLang } from "./LangProvider";

/** The live thing: the instructor sets up a course and watches its page change. */
export function Publish() {
  const { t, lang } = useLang();
  const p = t.publish;
  const c = p.card;
  const [price, setPrice] = useState(600);
  const [isPrivate, setPrivate] = useState(false);
  const [join, setJoin] = useState(0);
  const [count, setCount] = useState(20);
  const [qLang, setQLang] = useState(0);
  const priceId = useId();
  const countId = useId();

  const fmt = (n: number) => n.toLocaleString("en-US");
  const priceText = lang === "ar" ? `${fmt(price)} ${c.egp}` : `${c.egp} ${fmt(price)}`;

  return (
    <section id="publish" className="scroll-mt-0 pt-[clamp(120px,14vw,200px)]">
      <div className="md:grid md:grid-cols-12 md:gap-x-6">
        {/* Fixed output */}
        <div className="sticky top-0 z-10 flex h-[46svh] md:self-start items-start justify-center overflow-hidden bg-surface-2 px-5 pt-6 md:col-span-6 md:h-svh md:items-center md:pt-0">
          <article
            data-ui
            aria-live="polite"
            className="w-full max-w-[420px] bg-paper text-paper-ink"
          >
            <div className="relative aspect-[16/8] overflow-hidden bg-surface">
              <Image
                src="/shots/hero.webp"
                alt=""
                width={2560}
                height={1600}
                sizes="420px"
                className="h-full w-full object-cover object-[50%_30%]"
              />
              <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 bg-paper px-2.5 py-1 text-[13px] font-bold">
                {isPrivate ? <Lock className="size-3.5" aria-hidden /> : <Globe className="size-3.5" aria-hidden />}
                {isPrivate ? c.private : c.public}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-[20px] leading-snug font-extrabold">{c.course}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-[14px] text-paper-soft">
                {c.instructor}
                <BadgeCheck className="size-4 text-[#2f9c86]" aria-label={c.verified} />
              </p>
              <p className="mt-1 text-[13px] text-paper-soft">{c.stats}</p>
              <p className="mt-3 text-[13px] font-semibold text-[#17715f]">
                {c.practice(count, p.blocks.questions.langs[qLang])}
              </p>
              <div className="mt-4 flex items-end justify-between gap-3">
                <p className="text-[28px] leading-none font-black">{priceText}</p>
                <p className="text-end text-[13px] text-paper-soft">{c.payWith}</p>
              </div>
              {join === 2 && (
                <p className="mt-4 flex items-center justify-between border border-dashed border-[#cdd2df] px-3 py-2 text-[14px]">
                  <span className="flex items-center gap-1.5 text-paper-soft">
                    <KeyRound className="size-4" aria-hidden />
                    {c.code}
                  </span>
                  <span className="latin font-black tracking-wide">RZ-4KD9</span>
                </p>
              )}
              <span className="mt-4 flex h-12 w-full items-center justify-center bg-[#0f1623] text-[16px] font-extrabold text-white">
                {c.cta[join]}
              </span>
            </div>
          </article>
        </div>

        {/* Live controls */}
        <div className="frame md:col-span-5 md:col-start-8 md:px-0 md:pe-[var(--margin)]">
          <h2 className="t-xl mt-14 md:mt-[72px]" data-reveal>
            {p.heading}
          </h2>

          <Block title={p.blocks.price.title} body={p.blocks.price.body}>
            <label htmlFor={priceId} className="t-sm flex justify-between font-bold">
              <span>{p.blocks.price.label}</span>
              <span className="latin">{priceText}</span>
            </label>
            <input
              id={priceId}
              type="range"
              min={50}
              max={3000}
              step={50}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
          </Block>

          <Block title={p.blocks.visibility.title} body={p.blocks.visibility.body}>
            <Segmented
              label={p.blocks.visibility.label}
              options={p.blocks.visibility.options}
              value={isPrivate ? 1 : 0}
              onChange={(i) => setPrivate(i === 1)}
            />
          </Block>

          <Block title={p.blocks.join.title} body={p.blocks.join.body}>
            <Segmented
              label={p.blocks.join.label}
              options={p.blocks.join.options}
              value={join}
              onChange={setJoin}
            />
          </Block>

          <Block title={p.blocks.questions.title} body={p.blocks.questions.body} last>
            <label htmlFor={countId} className="t-sm flex justify-between font-bold">
              <span>{p.blocks.questions.label}</span>
              <span className="latin">{count}</span>
            </label>
            <input
              id={countId}
              type="range"
              min={5}
              max={50}
              step={5}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
            />
            <div className="mt-4">
              <Segmented
                label={p.blocks.questions.langLabel}
                options={p.blocks.questions.langs}
                value={qLang}
                onChange={setQLang}
              />
            </div>
          </Block>
        </div>
      </div>
    </section>
  );
}

function Block({
  title,
  body,
  children,
  last,
}: {
  title: string;
  body: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <div className={`pt-14 md:pt-[22svh] ${last ? "pb-24 md:pb-[30svh]" : ""}`}>
      <p className="t-lg" data-reveal>
        {title}
      </p>
      <p className="mt-3 text-[17px] leading-relaxed text-ink-soft" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
        {body}
      </p>
      <div className="mt-6" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
        {children}
      </div>
    </div>
  );
}

function Segmented({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: number;
  onChange: (i: number) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label}>
      <p className="t-sm mb-2 font-bold">{label}</p>
      <div className="flex bg-surface p-1">
        {options.map((o, i) => (
          <button
            key={o}
            role="radio"
            aria-checked={value === i}
            onClick={() => onChange(i)}
            className={`min-h-11 flex-1 px-3 text-[15px] font-bold transition-colors duration-150 ${
              value === i ? "bg-accent text-accent-ink" : "text-ink-soft hover:bg-surface-2 hover:text-ink"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
