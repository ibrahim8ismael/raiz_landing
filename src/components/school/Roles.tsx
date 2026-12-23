import type { ReactNode } from "react";
import { fill, type Dictionary } from "@/content/dictionary";
import { roles, type RoleId } from "@/content/school";
import { FeatureList } from "./ui";

type Screens = Dictionary["roles"]["screens"];

/** Three people, three devices, one school. */
export function Roles({
  t,
  soon,
  note,
}: {
  t: Dictionary["roles"];
  soon: string;
  note: string;
}) {
  const screens: Record<RoleId, ReactNode> = {
    owner: <OwnerScreen t={t.screens.owner} />,
    teacher: <TeacherScreen t={t.screens.teacher} />,
    parent: <ParentScreen t={t.screens.parent} />,
  };

  return (
    <section className="wide roles" aria-labelledby="roles-title">
      <div className="scene" aria-hidden="true">
        <div className="panel-paper" />
        <p>{note}</p>
      </div>
      <div className="inner">
        <h2 id="roles-title">{t.title}</h2>
        <div className="role-list">
          {roles.map(({ id, features }) => {
            const role = t.items[id];
            return (
              <article key={id} className="role">
                <div className="role-device">
                  <div className={`device device-${id}`} aria-hidden="true">
                    {screens[id]}
                  </div>
                </div>
                <div className="role-text">
                  <h3>{role.who}</h3>
                  <p>{role.title}</p>
                  <FeatureList
                    features={features}
                    text={role.features}
                    soon={soon}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function OwnerScreen({ t }: { t: Screens["owner"] }) {
  return (
    <>
      <div className="device-main">
        <p className="device-title">
          {t.title}
          <span className="legend">
            <i className="is-paid" /> {t.paid}
            <i className="is-late" /> {t.late}
          </span>
        </p>
        {t.grades.map(([name, paid, total]) => (
          <div key={name} className="grade">
            <span>{name}</span>
            <span className="grade-bar">
              <i style={{ width: `${(paid / total) * 100}%` }} />
            </span>
            <span>{fill(t.count, { paid, total })}</span>
          </div>
        ))}
      </div>
      <div className="device-side">
        <p className="device-title">{t.waiting}</p>
        {t.requests.map(([name, grade]) => (
          <div key={name} className="request">
            <p>
              <b>{name}</b>
              {grade}
            </p>
            <span className="mini-button">{t.approve}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function TeacherScreen({ t }: { t: Screens["teacher"] }) {
  return (
    <>
      <p className="device-title">{t.title}</p>
      {t.lessons.map(([period, name, status], index) => (
        <div key={period} className={`lesson ${index === 1 ? "is-now" : ""}`}>
          <b>{period}</b>
          <span>{name}</span>
          {status && <span className="paid">{status}</span>}
          {index === 1 && <span className="mini-button">{t.now}</span>}
        </div>
      ))}
    </>
  );
}

function ParentScreen({ t }: { t: Screens["parent"] }) {
  const tones = ["green", "yellow", "blue"];
  return (
    <>
      <p className="device-title">{t.title}</p>
      {t.items.map(({ title, text }, index) => (
        <div key={title} className={`notice mini-${tones[index]}`}>
          <h4>{title}</h4>
          <p>{text}</p>
        </div>
      ))}
    </>
  );
}
