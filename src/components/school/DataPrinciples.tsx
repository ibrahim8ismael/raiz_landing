import { FileSpreadsheet, FileText } from "lucide-react";
import type { Dictionary } from "@/content/dictionary";

export function DataPrinciples({ t }: { t: Dictionary["data"] }) {
  return (
    <section className="data" aria-labelledby="data-title">
      <div>
        <h2 id="data-title">{t.title}</h2>
        <ul>
          {t.items.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="export" aria-hidden="true">
        <div className="export-sheet">
          <p className="device-title">{t.export.title}</p>
          {t.export.files.map(([name, format]) => {
            const Icon = format === "PDF" ? FileText : FileSpreadsheet;
            return (
              <p key={name} className="export-file">
                <Icon size={22} strokeWidth={1.6} />
                <span>{name}</span>
                <b>{format}</b>
              </p>
            );
          })}
          <span className="btn btn-dark">{t.export.button}</span>
        </div>
      </div>
    </section>
  );
}
