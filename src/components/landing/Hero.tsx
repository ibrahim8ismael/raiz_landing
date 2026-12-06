"use client";

import Image from "next/image";
import { ArrowLeft, Check } from "lucide-react";
import { useLang } from "@/components/LangProvider";
import { URLS } from "@/lib/content-v3";

export function Hero() {
  const { c } = useLang();
  const h = c.hero;

  return (
    <section id="top" className="wrap pt-5 md:pt-8">
      <div className="bg-navy relative overflow-hidden rounded-[28px] text-white">
        {/* soft gold glow, decorative */}
        <div
          aria-hidden
          className="bg-gold/10 pointer-events-none absolute -top-40 size-[520px] rounded-full blur-3xl ltr:-right-40 rtl:-left-40"
        />
        <div className="relative grid items-center gap-10 px-6 py-10 md:px-12 md:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:py-16">
          <div>
            <span className="bg-gold/15 text-gold inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold">
              <span className="bg-gold size-2 rounded-full" aria-hidden />
              {h.badge}
            </span>
            <h1 className="h-hero mt-5 text-balance">{h.title}</h1>
            <p className="mt-5 max-w-[560px] text-[18px] leading-relaxed text-white/75">
              {h.sub}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={URLS.signup} className="btn btn-gold">
                {h.cta}
                <ArrowLeft size={18} className="fwd" aria-hidden />
              </a>
              <a href={URLS.demo} className="btn btn-ghost-light">
                {h.cta2}
              </a>
            </div>

            <ul className="mt-8 flex flex-col gap-2.5 text-[15px] text-white/80 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {h.points.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="bg-green grid size-5 place-items-center rounded-full">
                    <Check size={13} strokeWidth={3} aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl shadow-black/40">
            <Image
              src="/shots/control.webp"
              alt={h.shotAlt}
              width={2560}
              height={1600}
              priority
              sizes="(min-width:1024px) 560px, 92vw"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
