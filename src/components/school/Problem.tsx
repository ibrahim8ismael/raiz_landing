import type { Dictionary } from "@/content/dictionary";

type Papers = Dictionary["problem"]["papers"];

/** The papers a school works with today, and what replaces each pile. */
export function Problem({ t }: { t: Dictionary["problem"] }) {
  const { forms, sheet, notes, passwords } = t.papers;
  const piles = [
    <Forms key="forms" t={forms} />,
    <Sheet key="sheet" t={sheet} />,
    <Notes key="notes" t={notes} />,
    <Passwords key="passwords" t={passwords} />,
  ];

  return (
    <section className="problem" aria-labelledby="problem-title">
      <h2 id="problem-title">{t.title}</h2>
      <ul className="piles">
        {t.rows.map((row, index) => (
          <li key={row.before}>
            <div className="pile" aria-hidden="true">
              {piles[index]}
            </div>
            <p className="pile-before">
              <span className="sr-only">{t.before}: </span>
              {row.before}
            </p>
            <p className="pile-after">
              <span className="sr-only">{t.after}: </span>
              <mark>{row.after}</mark>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The same student written on three different forms */
function Forms({ t }: { t: Papers["forms"] }) {
  return t.titles.map((title) => (
    <div key={title} className="paper paper-form">
      <b>{title}</b>
      <p>
        {t.label} <span>{t.name}</span>
      </p>
      <i />
    </div>
  ));
}

function Sheet({ t }: { t: Papers["sheet"] }) {
  return (
    <div className="paper paper-sheet">
      <p dir="auto">{t.file}</p>
      <table>
        <thead>
          <tr>
            {t.columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => (
                <td key={index}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Notes({ t }: { t: Papers["notes"] }) {
  return t.map((note) => (
    <p key={note} className="paper paper-note">
      {note}
    </p>
  ));
}

function Passwords({ t }: { t: Papers["passwords"] }) {
  return (
    <div className="paper paper-passwords">
      <b>{t.title}</b>
      {t.rows.map((row, index) => (
        <p key={row}>
          {row}
          <span>{"•".repeat(5 + index)}</span>
        </p>
      ))}
    </div>
  );
}
