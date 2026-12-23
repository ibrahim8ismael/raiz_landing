/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Dictionary } from "@/content/dictionary";
import { brand, sections } from "@/content/school";
import { DemoLink } from "./ui";

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="footer">
      <div className="panel-paper" aria-hidden="true" />
      <div className="footer-main">
        <p>{t.footer.text}</p>
        <nav aria-label={t.footer.label}>
          {sections.map((id) => (
            <a key={id} href={`#${id}`}>
              {t.nav.links[id]}
            </a>
          ))}
          <Link
            href={t.otherLanguage.path}
            hrefLang={t.otherLanguage.locale}
            lang={t.otherLanguage.locale}
          >
            {t.otherLanguage.name}
          </Link>
        </nav>
        <DemoLink className="btn-white">{t.common.bookDemo}</DemoLink>
      </div>
      <p className="footer-copyright">
        © {brand.copyrightYear} {brand.name}. {t.footer.rights}
      </p>
      <img className="footer-name" src={brand.logoWhite} alt={brand.name} />
    </footer>
  );
}
