import type { ReactNode } from "react";

export function Soon({ children }: { children: ReactNode }) {
  return <span className="soon">{children}</span>;
}

export function DemoLink({
  children,
  className = "btn-dark",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <a className={`btn ${className}`} href="#demo">
      {children}
    </a>
  );
}

/** Torn sheet of paper behind a section, as wide as the page */
export function StripPaper() {
  return <div className="strip-paper" aria-hidden="true" />;
}

export function FeatureList({
  features,
  text,
  soon,
}: {
  features: readonly { id: string; soon?: true }[];
  text: Record<string, string>;
  soon: string;
}) {
  return (
    <ul className="feature-list">
      {features.map((feature) => (
        <li key={feature.id}>
          <span>{text[feature.id]}</span>
          {feature.soon && <Soon>{soon}</Soon>}
        </li>
      ))}
    </ul>
  );
}
