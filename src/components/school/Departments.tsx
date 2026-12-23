"use client";

import { Fragment, useState } from "react";
import type { Dictionary } from "@/content/dictionary";
import { departments } from "@/content/school";
import { FeatureList, Soon } from "./ui";

/** One student file. Each tab is a department, open to what it sees there. */
export function Departments({
  t,
  soon,
}: {
  t: Dictionary["departments"];
  soon: string;
}) {
  const [open, setOpen] = useState<string>(departments[0].id);
  const [before, after] = t.text.split("{soon}");

  return (
    <section
      id="departments"
      className="departments"
      aria-labelledby="departments-title"
    >
      <div className="split-head">
        <h2 id="departments-title">{t.title}</h2>
        <p>
          {before}
          <Soon>{soon}</Soon>
          {after}
        </p>
      </div>
      <div className="folder">
        {departments.map(({ id, tone, features }) => {
          const department = t.items[id];
          const isOpen = open === id;
          return (
            <Fragment key={id}>
              <h3 className={`folder-tab tone-${tone}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`department-${id}`}
                  onClick={() => setOpen(id)}
                >
                  {department.name}
                </button>
              </h3>
              <div
                id={`department-${id}`}
                className={`folder-page tone-${tone}`}
                hidden={!isOpen}
              >
                <div>
                  <p className="folder-name" aria-hidden="true">
                    {department.name}
                  </p>
                  <FeatureList
                    features={features}
                    text={department.features}
                    soon={soon}
                  />
                </div>
                <div className="record">
                  <p className="record-title">{t.file.title}</p>
                  <p className="record-student">
                    {t.file.student}
                    <span>{t.file.class}</span>
                  </p>
                  <dl>
                    {department.record.map(([label, value, isSoon]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>
                          {value}
                          {isSoon && <Soon>{soon}</Soon>}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
