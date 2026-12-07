"use client";

import Image from "next/image";
import { useLang } from "@/components/LangProvider";

/*
 * Payment brand marks. Sources:
 * - InstaPay: instapay.eg, Paymob: paymob.com, Fawry: fawry.com (official sites)
 * - Visa, Vodafone: Simple Icons (CC0); Mastercard: the two-circle mark
 * Order matches c.footer.payments, which supplies the alt text.
 */
const LOGOS = [
  { src: "/brand/pay/fawry.png", w: 158, h: 51, cls: "h-[30px]" },
  { src: "/brand/pay/instapay.png", w: 325, h: 42, cls: "h-[20px]" },
  {
    src: "/brand/pay/vodafone.svg",
    w: 24,
    h: 24,
    cls: "h-[26px]",
    word: "Cash",
  },
  { src: "/brand/pay/visa.svg", w: 24, h: 8, cls: "h-[20px]" },
  { src: "/brand/pay/mastercard.svg", w: 48, h: 30, cls: "h-[28px]" },
  { src: "/brand/pay/paymob.svg", w: 148, h: 32, cls: "h-[22px]" },
] as const;

export function PayLogo({ i, small }: { i: number; small?: boolean }) {
  const { c } = useLang();
  const l = LOGOS[i];
  return (
    <span
      dir="ltr"
      className={`flex items-center justify-center gap-1.5 ${small ? "origin-center scale-[0.8]" : ""}`}
    >
      <Image
        src={l.src}
        alt={c.footer.payments[i]}
        width={l.w}
        height={l.h}
        unoptimized
        className={`${l.cls} w-auto`}
      />
      {"word" in l && (
        <span className="latin text-[18px] leading-none font-extrabold text-[#E60000]">
          {l.word}
        </span>
      )}
    </span>
  );
}

/** Standalone section near the end: how students pay. */
export function PayStrip() {
  const { c } = useLang();
  const p = c.payStrip;
  return (
    <section className="bg-soft py-16 md:py-20">
      <div className="wrap">
        <div data-reveal className="mx-auto max-w-[820px] text-center">
          <h2 className="h-sec">{p.title}</h2>
          <p className="text-muted mt-3 text-[17px]">{p.sub}</p>
        </div>
        <ul className="mx-auto mt-10 grid max-w-[1040px] grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-6">
          {LOGOS.map((_, i) => (
            <li
              key={i}
              data-reveal
              style={{ "--i": i } as React.CSSProperties}
              className="lift grid h-[88px] place-items-center rounded-2xl bg-white px-5 shadow-[0_1px_0_var(--line)]"
            >
              <PayLogo i={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
