"use client";

import Image from "next/image";
import { useLang } from "./LangProvider";

const SHOTS: Record<string, string> = {
  control: "/shots/control.webp",
  ai: "/shots/ai.webp",
  store: "/shots/earnings.webp",
  earnings: "/shots/demo-store.webp",
};

export function Journey() {
  const { t } = useLang();
  const j = t.journey;
  return (
    <section id="journey" className="frame scroll-mt-8 pt-[clamp(120px,14vw,200px)]">
      <div className="grid12">
        <div className="col-span-12 md:col-span-7 md:col-start-5 lg:col-span-6 lg:col-start-5">
          <h2 className="t-lg" data-reveal>
            {j.heading}
          </h2>
          <div className="mt-10 space-y-14 md:mt-12 md:space-y-[72px]">
            {j.steps.map((s) => (
              <div key={s.shot}>
                <p className="t-md text-ink-soft" data-reveal>
                  <strong className="font-extrabold text-ink">{s.lead}</strong> {s.body}
                </p>
                <figure className="mt-5 overflow-hidden bg-surface" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
                  <Image
                    src={SHOTS[s.shot]}
                    alt={s.alt}
                    width={2560}
                    height={1600}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </figure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
