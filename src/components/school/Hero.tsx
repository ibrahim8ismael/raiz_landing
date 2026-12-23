/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import type { Dictionary } from "@/content/dictionary";
import { brand } from "@/content/school";
import { art } from "./assets";
import { DemoLink } from "./ui";
import { ParentScreen, PrincipalScreen } from "./HeroScreens";

function Cutout({
  mask,
  color,
  className,
  children,
}: {
  mask: string;
  color: string;
  className: string;
  children?: ReactNode;
}) {
  return (
    <div className={`cutout ${className}`}>
      <div
        className="cutout-mask"
        style={{ maskImage: `url(${mask})`, background: color }}
      >
        {children}
      </div>
    </div>
  );
}

export function Hero({ t }: { t: Dictionary }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-sky" aria-hidden="true" />
      <img className="cloud cloud-left" src={art.cloud} alt="" />
      <img className="cloud cloud-right" src={art.cloud} alt="" />
      <div className="collage" aria-hidden="true">
        <img className="hero-outline" src={brand.outline} alt="" />
        <Cutout mask={art.sheetMask} color="#f7f7f7" className="cut-sheet" />
        <Cutout
          mask={art.blobSquareMask}
          color="rgb(184,202,245)"
          className="cut-blue"
        >
          <div className="texture" />
        </Cutout>
        <Cutout mask={art.ufoMask} color="white" className="cut-black">
          <img src={art.blackPaper} alt="" />
        </Cutout>
        <div className="cutout cut-grey">
          <div className="cutout-mask cut-grey-back" />
          <div className="cutout-mask cut-grey-front">
            <div className="texture" />
          </div>
        </div>
        <Cutout mask={art.blobMask} color="white" className="cut-notebook">
          <img src={art.notebook} alt="" />
        </Cutout>
      </div>
      <div className="hero-copy">
        <h1 id="hero-title">{t.hero.title}</h1>
        <p>{t.hero.text}</p>
        <div className="hero-actions">
          <DemoLink>{t.common.bookDemo}</DemoLink>
          <a className="btn btn-glass" href="#day">
            {t.common.seeHow}
          </a>
        </div>
      </div>
      <PrincipalScreen t={t.screens} />
      <ParentScreen t={t.screens} />
    </section>
  );
}
