"use client";

import { useState, type ReactNode } from "react";
import { Bell, Check, RotateCcw } from "lucide-react";
import { fill, type Dictionary } from "@/content/dictionary";
import { StripPaper } from "./ui";

type DayText = Dictionary["day"];

/** Two moments of a school day that the visitor plays from both sides. */
export function Day({ t, note }: { t: DayText; note: string }) {
  const [story, setStory] = useState(0);

  return (
    <section id="day" className="strip day" aria-labelledby="day-title">
      <StripPaper />
      <div className="inner">
        <div className="day-head">
          <h2 id="day-title">{t.title}</h2>
          <p>{t.text}</p>
          <div className="day-tabs" role="group" aria-label={t.choose}>
            {t.stories.map(({ title }, index) => (
              <button
                key={title}
                type="button"
                aria-pressed={story === index}
                onClick={() => setStory(index)}
              >
                {title}
              </button>
            ))}
          </div>
        </div>
        {story === 0 ? (
          <AbsenceStory t={t} note={note} />
        ) : (
          <FeesStory t={t} note={note} />
        )}
      </div>
    </section>
  );
}

function AbsenceStory({ t, note }: { t: DayText; note: string }) {
  const { absence } = t;
  // Starts with one student absent, so both sides have something to show
  const [absent, setAbsent] = useState<number | null>(1);
  const [reason, setReason] = useState<string | null>(null);
  const [reviewed, setReviewed] = useState(false);

  function record(student: number | null) {
    setAbsent(student);
    setReason(null);
    setReviewed(false);
  }

  return (
    <Stage
      steps={t.stories[0].steps}
      done={[absent !== null, absent !== null, reason !== null, reviewed]}
      current={absent === null ? 0 : reason === null ? 2 : reviewed ? null : 3}
      restart={t.restart}
      onRestart={reviewed ? () => record(null) : undefined}
      note={note}
      phoneTitle={t.parentApp}
      school={
        <>
          <SheetHead title={absence.register} text={absence.class} />
          <ul className="register">
            {absence.students.map((student, index) => (
              <li key={student}>
                <button
                  type="button"
                  aria-pressed={absent === index}
                  onClick={() => record(absent === index ? null : index)}
                >
                  <span>{student}</span>
                  <b className={absent === index ? "late" : "paid"}>
                    {absent === index ? absence.absent : absence.present}
                  </b>
                </button>
              </li>
            ))}
          </ul>
        </>
      }
      phone={
        absent === null ? (
          <p className="handset-idle">{absence.idle}</p>
        ) : (
          <Notice key={absent} tone="peach" title={absence.alertTitle}>
            <p>{fill(absence.alert, { name: absence.students[absent] })}</p>
            {reason ? (
              <Done>{absence.reasonSent}</Done>
            ) : (
              <Choices
                label={absence.askReason}
                options={absence.reasons}
                onChoose={setReason}
              />
            )}
          </Notice>
        )
      }
      reply={
        reason && (
          <div className="stage-reply">
            <p>
              {absence.leader}
              <b>{reason}</b>
            </p>
            {reviewed ? (
              <span className="paid">{absence.reviewed}</span>
            ) : (
              <button
                type="button"
                className="btn btn-dark btn-small"
                onClick={() => setReviewed(true)}
              >
                {absence.review}
              </button>
            )}
          </div>
        )
      }
    />
  );
}

function FeesStory({ t, note }: { t: DayText; note: string }) {
  const { fees } = t;
  const [sent, setSent] = useState(false);
  const [late, setLate] = useState(false);
  const [method, setMethod] = useState<string | null>(null);
  const status = method ? "paid" : late ? "late" : sent ? "sent" : "draft";

  function restart() {
    setSent(false);
    setLate(false);
    setMethod(null);
  }

  return (
    <Stage
      steps={t.stories[1].steps}
      done={[true, sent, method !== null, late]}
      current={!sent ? 1 : method === null ? 2 : null}
      restart={t.restart}
      onRestart={method ? restart : undefined}
      note={note}
      phoneTitle={t.parentApp}
      school={
        <>
          <SheetHead title={fees.title} />
          <dl className="invoice">
            {fees.rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div>
              <dt>{fees.status}</dt>
              <dd>
                <b
                  className={
                    {
                      draft: "waiting",
                      sent: "waiting",
                      late: "late",
                      paid: "paid",
                    }[status]
                  }
                >
                  {fees.statuses[status]}
                </b>
              </dd>
            </div>
          </dl>
          <div className="sheet-actions">
            {status === "draft" && (
              <button
                type="button"
                className="btn btn-dark"
                onClick={() => setSent(true)}
              >
                {fees.send}
              </button>
            )}
            {status === "sent" && (
              <button
                type="button"
                className="btn btn-dark"
                onClick={() => setLate(true)}
              >
                {fees.passDate}
              </button>
            )}
          </div>
        </>
      }
      phone={
        !sent ? (
          <p className="handset-idle">{fees.idle}</p>
        ) : method ? (
          <Notice key="receipt" tone="green" title={fees.receipt}>
            <Done>{fill(fees.receiptText, { method })}</Done>
          </Notice>
        ) : (
          <Notice
            key={status}
            tone={late ? "peach" : "yellow"}
            title={late ? fees.reminder : fees.invoice}
          >
            <p>{late ? fees.reminderText : fees.invoiceText}</p>
            <Choices
              label={fees.payWith}
              options={fees.methods}
              onChoose={setMethod}
            />
          </Notice>
        )
      }
    />
  );
}

/** What happens, the school's side, and the parent's side. */
function Stage({
  steps,
  done,
  current,
  restart,
  onRestart,
  note,
  phoneTitle,
  school,
  phone,
  reply,
}: {
  steps: { who: string; what: string }[];
  done: boolean[];
  current: number | null;
  restart: string;
  onRestart?: () => void;
  note: string;
  phoneTitle: string;
  school: ReactNode;
  phone: ReactNode;
  /** What comes back to the school from the phone */
  reply?: ReactNode;
}) {
  return (
    <div className="stage">
      <div className="stage-story">
        <ol>
          {steps.map((step, index) => (
            <li
              key={step.what}
              className={
                done[index] ? "is-done" : index === current ? "is-current" : ""
              }
              aria-current={index === current ? "step" : undefined}
            >
              <span className="stage-mark" aria-hidden="true">
                {done[index] && <Check size={16} strokeWidth={2.6} />}
              </span>
              <b>{step.who}</b>
              <p>{step.what}</p>
            </li>
          ))}
        </ol>
        {onRestart && (
          <button type="button" className="stage-restart" onClick={onRestart}>
            <RotateCcw size={18} strokeWidth={1.8} aria-hidden="true" />
            {restart}
          </button>
        )}
      </div>
      <div className="sheet">{school}</div>
      <div className="handset">
        <div className="handset-screen">
          <p className="handset-note">{note}</p>
          <p className="handset-title">{phoneTitle}</p>
          <div aria-live="polite">{phone}</div>
        </div>
      </div>
      {reply}
    </div>
  );
}

function SheetHead({ title, text }: { title: string; text?: string }) {
  return (
    <div className="sheet-head">
      <h3>{title}</h3>
      {text && <p>{text}</p>}
    </div>
  );
}

function Notice({
  tone,
  title,
  children,
}: {
  tone: "peach" | "yellow" | "green";
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={`notice mini-${tone}`}>
      <h4>
        <Bell size={18} strokeWidth={1.8} aria-hidden="true" />
        {title}
      </h4>
      {children}
    </div>
  );
}

function Choices({
  label,
  options,
  onChoose,
}: {
  label: string;
  options: string[];
  onChoose: (option: string) => void;
}) {
  return (
    <div className="choices" role="group" aria-label={label}>
      <b>{label}</b>
      {options.map((option) => (
        <button key={option} type="button" onClick={() => onChoose(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}

function Done({ children }: { children: ReactNode }) {
  return (
    <p className="notice-done">
      <Check size={18} strokeWidth={2.4} aria-hidden="true" />
      {children}
    </p>
  );
}
