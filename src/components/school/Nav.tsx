"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Dictionary } from "@/content/dictionary";
import { brand, sections } from "@/content/school";
import { DemoLink } from "./ui";

export function Nav({
  t,
  common,
  otherLanguage,
}: {
  t: Dictionary["nav"];
  common: Dictionary["common"];
  otherLanguage: Dictionary["otherLanguage"];
}) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header ref={header} className={`nav ${open ? "is-open" : ""}`}>
      <div className="nav-row">
        <a className="nav-brand" href="#top" aria-label={brand.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={brand.logoBlack} alt="" width={75} height={20} />
        </a>
        <nav className="nav-links" aria-label={t.label}>
          {sections.map((id) => (
            <a key={id} href={`#${id}`}>
              {t.links[id]}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <Link
            className="nav-language"
            href={otherLanguage.path}
            hrefLang={otherLanguage.locale}
            lang={otherLanguage.locale}
            aria-label={otherLanguage.name}
          >
            <span className="nav-language-name">{otherLanguage.name}</span>
            <span className="nav-language-short">{otherLanguage.short}</span>
          </Link>
          <DemoLink className="btn-dark btn-small">{common.bookDemo}</DemoLink>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? t.close : t.open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <div id="nav-menu" className="nav-menu" hidden={!open}>
        {sections.map((id) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            {t.links[id]}
          </a>
        ))}
      </div>
    </header>
  );
}
