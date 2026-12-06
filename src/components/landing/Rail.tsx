"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLang } from "@/components/LangProvider";

/**
 * A section heading with a horizontal, snap-scrolling card rail.
 * The arrow pair is physical (left / right) in both languages.
 */
export function Rail({
  id,
  title,
  sub,
  action,
  children,
}: {
  id?: string;
  title: string;
  sub?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { lang } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ left: true, right: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const s = Math.abs(el.scrollLeft);
    const atStart = s < 4;
    const atEnd = s > max - 4;
    const rtl = getComputedStyle(el).direction === "rtl";
    setEdge({ left: rtl ? atEnd : atStart, right: rtl ? atStart : atEnd });
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update, lang]);

  const go = (sign: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: sign * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrow =
    "grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink disabled:cursor-default disabled:opacity-35 disabled:hover:border-line";

  return (
    <section id={id} className="py-16 md:py-20">
      <div className="wrap mb-8 flex items-end justify-between gap-6">
        <div data-reveal>
          <h2 className="h-sec">{title}</h2>
          {sub && (
            <p className="text-muted mt-2 max-w-[620px] text-[17px]">{sub}</p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-4">
          {action}
          <div dir="ltr" className="hidden gap-2 md:flex">
            <button
              type="button"
              className={arrow}
              disabled={edge.left}
              onClick={() => go(-1)}
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className={arrow}
              disabled={edge.right}
              onClick={() => go(1)}
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
      <div ref={ref} className="rail">
        {children}
      </div>
    </section>
  );
}
