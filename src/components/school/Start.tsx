import { fill, type Dictionary } from "@/content/dictionary";
import { brand, schoolYear } from "@/content/school";
import { StripPaper } from "./ui";

/** The steps to the first day, drawn as a school timetable. */
export function Start({ t }: { t: Dictionary["start"] }) {
  const team = fill(t.team, { brand: brand.name });
  return (
    <section id="start" className="strip start" aria-labelledby="start-title">
      <StripPaper />
      <div className="inner">
        <div className="split-head">
          <h2 id="start-title">{t.title}</h2>
          <p>{fill(t.text, { year: schoolYear })}</p>
        </div>
        <div className="timetable">
          <div className="timetable-labels" aria-hidden="true">
            <p>{t.school}</p>
            <p>{team}</p>
          </div>
          <ol>
            {t.steps.map((step) => (
              <li key={step.name}>
                <h3>{step.name}</h3>
                <p>
                  <b>{t.school}</b>
                  {step.school}
                </p>
                <p>
                  <b>{team}</b>
                  {step.team}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
