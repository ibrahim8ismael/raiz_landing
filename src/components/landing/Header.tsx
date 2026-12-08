"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { useLang } from "@/components/LangProvider";
import { URLS } from "@/lib/content-v3";

export function Header() {
  const { c, toggle } = useLang();
  const h = c.header;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "border-line bg-white/85 shadow-[0_8px_30px_-18px_rgb(12_26_46/0.35)]"
          : "border-transparent bg-white"
      }`}
    >
      <span className="progress" aria-hidden />
      <div className="wrap flex h-[64px] items-center gap-3 sm:h-[72px] sm:gap-6">
        <a href="#top" className="shrink-0" aria-label="Raiz College">
          <Image
            src="/brand/logo-full-black.png"
            alt="Raiz"
            width={1024}
            height={700}
            className="h-9 w-auto sm:h-11"
            priority
          />
        </a>

        <nav className="text-muted hidden items-center gap-7 text-[15px] font-semibold lg:flex">
          {h.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={h.langLabel}
            className="text-muted hover:text-ink inline-flex h-[42px] items-center gap-1.5 rounded-[10px] px-2 text-[15px] font-semibold sm:px-3"
          >
            <Globe size={18} aria-hidden />
            <span className="hidden sm:inline">{h.lang}</span>
          </button>
          <a
            href={URLS.login}
            className="btn btn-sm btn-line hidden md:inline-flex"
          >
            {h.login}
          </a>
          <a
            href={URLS.signup}
            className="btn btn-sm btn-navy max-[359px]:px-3 max-[359px]:text-[14px]"
          >
            {h.signup}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={h.menu}
            className="border-line inline-flex size-[42px] items-center justify-center rounded-[10px] border lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="enter wrap border-line flex flex-col gap-1 border-t pt-3 pb-5 lg:hidden">
          {h.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-3 text-[17px] font-bold"
            >
              {l.label}
            </a>
          ))}
          <a href={URLS.login} className="btn btn-line mt-2 md:hidden">
            {h.login}
          </a>
        </nav>
      )}
    </header>
  );
}
