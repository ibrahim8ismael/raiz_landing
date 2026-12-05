"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { LINKS } from "@/lib/content";
import { BOOK_CALL } from "@/lib/content-v2";
import { useLang } from "./LangProvider";

export function Hero() {
  const { t, x, toggle } = useLang();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#outputs", label: x.nav.outputs },
    { href: "#earnings", label: x.nav.earnings },
    { href: "#compare", label: x.nav.compare },
    { href: "#faq", label: x.nav.faq },
  ];

  return (
    <header className="frame relative overflow-hidden bg-bg pt-6 md:pt-8">
      {/* Phone top row */}
      <div className="flex items-center justify-between md:hidden">
        <Image
          src="/brand/logo-full-white.png"
          alt="Raiz College"
          width={1024}
          height={700}
          className="h-11 w-auto"
          priority
        />
        <div className="flex items-center gap-5">
          <button
            onClick={toggle}
            aria-label={t.nav.langLabel}
            className="link t-sm min-h-11 font-bold"
          >
            {t.nav.lang}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="phone-nav"
            className="link t-sm min-h-11 font-bold"
          >
            {t.nav.menu}
          </button>
        </div>
      </div>
      {open && (
        <nav id="phone-nav" className="mt-4 bg-surface p-5 md:hidden" aria-label={t.nav.menu}>
          <ul className="flex flex-col gap-3 text-xl font-bold">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="link block py-1">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="grid12 md:min-h-[60svh]">
        {/* Narrow talk */}
        <div className="order-2 col-span-12 flex flex-col md:order-none md:col-span-4">
          <Image
            src="/brand/logo-full-white.png"
            alt="Raiz College"
            width={1024}
            height={700}
            className="hidden h-14 w-auto self-start md:block"
            priority
          />
          <div className="hero-after order-2 mt-8 md:order-none md:mt-[14svh]">
            <p className="t-md max-w-[26ch] text-ink md:text-[22px] md:leading-[1.45]">
              {t.hero.sub}
            </p>
            <a href={LINKS.instructorSignup} className="btn mt-8 w-full md:w-auto">
              {t.hero.cta}
              <ArrowLeft className="arrow size-5" aria-hidden />
            </a>
            <a
              href={BOOK_CALL}
              className="link mt-4 flex min-h-11 items-center justify-center text-[17px] font-bold text-ink md:mt-0 md:ms-6 md:inline-flex"
            >
              {x.hero.cta2}
            </a>
            <ul className="mt-10 space-y-2 md:mt-12">
              {x.hero.facts.map((f) => (
                <li key={f} className="t-sm flex items-center gap-2 text-ink-soft">
                  <Check className="size-4 shrink-0 text-teal" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Wide headline */}
        <div className="order-1 col-span-12 md:order-none md:col-span-8">
          <nav className="hidden items-center justify-between md:flex" aria-label="Primary">
            <ul className="t-sm flex gap-8 font-semibold">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link text-ink-soft hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-6">
              <button
                onClick={toggle}
                aria-label={t.nav.langLabel}
                className="link t-sm font-bold text-ink-soft hover:text-ink"
              >
                {t.nav.lang}
              </button>
              <a href={LINKS.instructorSignup} className="link t-sm font-bold text-accent">
                {t.nav.cta}
              </a>
            </div>
          </nav>
          <h1 className="t-display mt-10 md:mt-[6svh]">
            <span className="mask-line">
              <span>{t.hero.lines[0]}</span>
            </span>
            <span className="mask-line">
              <span>{t.hero.lines[1]}</span>
            </span>
          </h1>
        </div>
      </div>

      {/* Product picture, cropped by the section's bottom edge */}
      <div className="grid12 mt-12 md:mt-6">
        <div className="relative col-span-12 -mx-[var(--margin)] md:col-span-8 md:col-start-5 md:mx-0">
          <div className="relative z-10 me-auto -mb-16 w-[64%] bg-accent p-5 text-accent-ink md:-mb-14 md:w-[260px] md:p-6">
            <p className="latin text-[40px] leading-none font-black">{t.hero.figure}</p>
            <p className="t-sm mt-2 font-bold">{t.hero.figureText}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-surface md:aspect-auto md:h-[64svh]">
            <Image
              src="/shots/hero.webp"
              alt={t.hero.shotAlt}
              width={2560}
              height={1600}
              priority
              sizes="(min-width: 768px) 66vw, 100vw"
              className="drift h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
