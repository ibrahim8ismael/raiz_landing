import { Check, Minus } from "lucide-react";
import type { Dictionary } from "@/content/dictionary";
import {
  addedIn,
  firstRelease,
  packageGroups,
  packageHas,
  packages,
  type PackageId,
} from "@/content/school";
import { DemoLink, Soon } from "./ui";

type Props = {
  t: Dictionary["packages"];
  common: Dictionary["common"];
};

export function Packages({ t, common }: Props) {
  return (
    <section
      id="packages"
      className="packages"
      aria-labelledby="packages-title"
    >
      <div className="split-head">
        <h2 id="packages-title">{t.title}</h2>
        <p>{t.text}</p>
      </div>

      {/* Each sheet lies on the bigger one that includes it */}
      <div className="nest nest-complete">
        <div className="nest nest-advanced">
          <div className="nest nest-basic">
            <Package id="basic" t={t} common={common} />
          </div>
          <Package id="advanced" t={t} common={common} />
        </div>
        <Package id="complete" t={t} common={common} />
      </div>

      <Compare t={t} common={common} />

      <div className="extras">
        <h3>{t.inEvery.title}</h3>
        <ul>
          {t.inEvery.items.map((item) => (
            <li key={item}>
              <Check size={20} strokeWidth={2.2} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div className="extras-add-on">
          <h3>
            {t.addOn.title} <Soon>{common.soon}</Soon>
          </h3>
          <p>{t.addOn.text}</p>
        </div>
      </div>
    </section>
  );
}

function Package({ id, t, common }: Props & { id: PackageId }) {
  return (
    <div className="nest-body">
      <h3>{t.names[id]}</h3>
      <p>{t.fit[id]}</p>
      <p className="nest-launch">
        {t.launch[id]}
        {id !== firstRelease && <Soon>{common.soon}</Soon>}
      </p>
      {id !== "basic" && <p className="nest-adds">{t.adds[id]}</p>}
      <ul>
        {addedIn(id).map((row) => (
          <li key={row.id}>
            <Check size={18} strokeWidth={2.2} aria-hidden="true" />
            <span>
              {t.rows[row.id]}
              {row.afterPilot && <small> {t.afterPilot}</small>}
            </span>
          </li>
        ))}
      </ul>
      {id === firstRelease && (
        <DemoLink className="btn-white">{common.bookDemo}</DemoLink>
      )}
    </div>
  );
}

function Compare({ t, common }: Props) {
  return (
    <details className="compare">
      <summary>{t.compare}</summary>
      <table>
        <thead>
          <tr>
            <td />
            {packages.map((id) => (
              <th key={id} scope="col">
                {t.names[id]}
                {id !== firstRelease && <Soon>{common.soon}</Soon>}
              </th>
            ))}
          </tr>
        </thead>
        {packageGroups.map((group) => (
          <tbody key={group.id}>
            <tr className="compare-group">
              <th colSpan={4} scope="colgroup">
                {t.groups[group.id]}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={row.id}>
                <th scope="row">
                  {t.rows[row.id]}
                  {"afterPilot" in row && <small> {t.afterPilot}</small>}
                </th>
                {packages.map((id) => (
                  <td key={id}>
                    {!packageHas(id, row) ? (
                      <Minus size={18} aria-label={t.notIncluded} role="img" />
                    ) : (
                      ("hasValues" in row && t.values[row.id][id]) || (
                        <Check size={18} aria-label={t.included} role="img" />
                      )
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </details>
  );
}
