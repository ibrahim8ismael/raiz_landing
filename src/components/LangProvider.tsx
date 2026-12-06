"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { V3_DICT, type Lang, type V3 } from "@/lib/content-v3";

type Ctx = { lang: Lang; c: V3; toggle: () => void };

const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("ar");

  // Pick up a saved choice after hydration (the head script already set dir).
  useEffect(() => {
    try {
      // Runs once after hydration so server and client first render match.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (localStorage.getItem("raiz-lang") === "en") setLang("en");
    } catch {}
  }, []);

  useEffect(() => {
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = V3_DICT[lang].meta.title;
    try {
      localStorage.setItem("raiz-lang", lang);
    } catch {}
  }, [lang]);

  const toggle = () => setLang((l) => (l === "ar" ? "en" : "ar"));

  return (
    <LangContext.Provider value={{ lang, c: V3_DICT[lang], toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
