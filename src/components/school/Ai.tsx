import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { fill, type Dictionary } from "@/content/dictionary";
import { Soon } from "./ui";

/** One lesson on the board: prepared, studied, then reviewed. */
export function Ai({ t }: { t: Dictionary["ai"] }) {
  const screens: ReactNode[] = [
    <Lesson key="lesson" t={t.lesson} />,
    <Chat key="chat" t={t.chat} />,
    <Gaps key="gaps" t={t.gaps} />,
  ];

  return (
    <section className="wide board" aria-labelledby="ai-title">
      <div className="panel-paper" aria-hidden="true" />
      <div className="inner">
        <div className="split-head">
          <h2 id="ai-title">{t.title}</h2>
          <p>
            <Soon>{t.soon}</Soon>
            {t.text}
          </p>
        </div>
        <ol className="board-parts">
          {t.parts.map((part, index) => (
            <li key={part.title}>
              <div className="board-screen" aria-hidden="true">
                {screens[index]}
              </div>
              <h3>{part.title}</h3>
              <p>{part.text}</p>
              {part.never && <p className="board-never">{part.never}</p>}
            </li>
          ))}
        </ol>
        <ul className="board-safety">
          {t.safety.map((item) => (
            <li key={item}>
              <Check size={20} strokeWidth={2.2} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Lesson({ t }: { t: Dictionary["ai"]["lesson"] }) {
  return (
    <div className="lesson-draft">
      <p className="waiting">{t.status}</p>
      <p className="device-title">{t.title}</p>
      <ul>
        {t.parts.map((part) => (
          <li key={part}>{part}</li>
        ))}
      </ul>
      <span className="mini-button">{t.approve}</span>
    </div>
  );
}

function Chat({ t }: { t: Dictionary["ai"]["chat"] }) {
  return (
    <div className="chat">
      <p className="chat-student">{t.student}</p>
      <p>{t.assistant}</p>
      <p className="chat-student">{t.reply}</p>
    </div>
  );
}

function Gaps({ t }: { t: Dictionary["ai"]["gaps"] }) {
  const lowest = Math.min(...t.rows.map(([, understood]) => understood));
  return (
    <div className="gaps">
      <p className="device-title">{t.title}</p>
      {t.rows.map(([name, understood]) => (
        <div key={name} className={understood === lowest ? "is-lowest" : ""}>
          <p>
            <span>{name}</span>
            <span>{fill(t.count, { number: understood, total: t.total })}</span>
          </p>
          <span className="grade-bar">
            <i style={{ width: `${(understood / t.total) * 100}%` }} />
          </span>
        </div>
      ))}
      <p className="gaps-review">{t.review}</p>
    </div>
  );
}
