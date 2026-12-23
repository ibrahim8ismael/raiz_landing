import type { ReactNode } from "react";
import {
  Bell,
  CalendarDays,
  ClipboardList,
  FileText,
  House,
  MessageSquare,
  Wallet,
} from "lucide-react";
import type { Dictionary } from "@/content/dictionary";

const sidebar = [
  { id: "home", Icon: House },
  { id: "admissions", Icon: ClipboardList },
  { id: "fees", Icon: Wallet },
  { id: "timetable", Icon: CalendarDays },
  { id: "records", Icon: FileText },
  { id: "messages", Icon: MessageSquare },
] as const;

const applications = [4, 2, 6];
const filesToCheck = [5, 3];

/** Illustration of the principal's screen. Shows first-release parts only. */
export function PrincipalScreen({ t }: { t: Dictionary["screens"] }) {
  const { principal } = t;
  return (
    <div className="screen" role="img" aria-label={principal.label}>
      <div className="screen-bar">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span className="screen-tab">{t.note}</span>
      </div>
      <div className="screen-body">
        <div className="screen-side">
          <p className="screen-school">
            <i />
            {principal.school}
          </p>
          {sidebar.map(({ id, Icon }, index) => (
            <p key={id} className={index === 0 ? "is-active" : ""}>
              <Icon size={17} strokeWidth={1.6} />
              {principal.sidebar[id]}
            </p>
          ))}
        </div>
        <div className="screen-main">
          <p className="screen-title">{principal.title}</p>
          <div className="screen-cards">
            <div className="mini mini-peach">
              <h4>{principal.attendance.title}</h4>
              {principal.attendance.rows.map(([name, value]) => (
                <Row key={name} name={name} value={value} />
              ))}
              <p className="mini-note">{principal.attendance.note}</p>
            </div>
            <div className="mini mini-yellow">
              <h4>{principal.fees.title}</h4>
              <Row
                name={principal.fees.first}
                value={<b className="paid">{principal.fees.paid}</b>}
              />
              <Row
                name={principal.fees.second}
                value={<b className="late">{principal.fees.late}</b>}
              />
              <p className="mini-note">{principal.fees.note}</p>
            </div>
            <div className="mini mini-blue">
              <h4>{principal.admissions.title}</h4>
              {principal.admissions.rows.map((name, index) => (
                <Row key={name} name={name} value={applications[index]} />
              ))}
              <p className="mini-note">{principal.admissions.note}</p>
            </div>
            <div className="mini mini-green">
              <h4>{principal.messages.title}</h4>
              {principal.messages.items.map((message) => (
                <p key={message} className="mini-message">
                  {message}
                </p>
              ))}
            </div>
            <div className="mini mini-sky">
              <h4>{principal.timetable.title}</h4>
              {principal.timetable.rows.map(([name, value]) => (
                <Row key={name} name={name} value={value} />
              ))}
            </div>
            <div className="mini mini-peach">
              <h4>{principal.records.title}</h4>
              {principal.records.rows.map((name, index) => (
                <Row key={name} name={name} value={filesToCheck[index]} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Illustration of the parent app, for small screens. */
export function ParentScreen({ t }: { t: Dictionary["screens"] }) {
  const { parent } = t;
  return (
    <div className="phone" role="img" aria-label={parent.label}>
      <div className="phone-screen">
        <p className="phone-note">{t.note}</p>
        <p className="phone-title">{parent.title}</p>
        <div className="mini mini-peach">
          <h4>
            <Bell size={17} strokeWidth={1.8} />
            {parent.absence.title}
          </h4>
          <p className="mini-text">{parent.absence.text}</p>
          <p className="mini-button">{parent.absence.button}</p>
        </div>
        <div className="mini mini-yellow">
          <h4>{parent.fees.title}</h4>
          <Row
            name={parent.fees.status}
            value={<b className="late">{parent.fees.value}</b>}
          />
          <p className="mini-button">{parent.fees.button}</p>
        </div>
        <div className="mini mini-blue">
          <h4>{parent.message.title}</h4>
          <p className="mini-text">{parent.message.text}</p>
        </div>
      </div>
    </div>
  );
}

function Row({ name, value }: { name: string; value: ReactNode }) {
  return (
    <p className="mini-row">
      <span>{name}</span>
      <span>{value}</span>
    </p>
  );
}
