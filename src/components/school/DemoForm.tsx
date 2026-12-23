"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, type FormEvent, type ReactNode } from "react";
import { fill, type Dictionary } from "@/content/dictionary";
import {
  demoFormEndpoint,
  governorates,
  jobs,
  schoolTypes,
  schoolYear,
} from "@/content/school";
import { art } from "./assets";

type Status = "idle" | "sending" | "sent" | "failed" | "not-connected";

export function DemoForm({
  t,
  bookDemo,
}: {
  t: Dictionary["demo"];
  bookDemo: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const messages: Partial<Record<Status, string>> = {
    sent: t.sent,
    failed: t.failed,
    "not-connected": t.notConnected,
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!demoFormEndpoint) {
      setStatus("not-connected");
      return;
    }
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(demoFormEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section id="demo" className="wide demo" aria-labelledby="demo-title">
      <div className="demo-hills" aria-hidden="true" />
      <img className="cloud demo-cloud-start" src={art.cloud} alt="" />
      <img className="cloud demo-cloud-end" src={art.cloud} alt="" />
      <div className="demo-copy">
        <h2 id="demo-title">{t.title}</h2>
        <p>{fill(t.text, { year: schoolYear })}</p>
      </div>
      <form onSubmit={submit}>
        <Field label={t.fields.name} name="name">
          <input id="name" name="name" autoComplete="name" required />
        </Field>
        <Field label={t.fields.job} name="job">
          <Select name="job" options={jobs} text={t.jobs} choose={t.choose} />
        </Field>
        <Field label={t.fields.school} name="school">
          <input
            id="school"
            name="school"
            autoComplete="organization"
            required
          />
        </Field>
        <Field label={t.fields.schoolType} name="schoolType">
          <Select
            name="schoolType"
            options={schoolTypes}
            text={t.schoolTypes}
            choose={t.choose}
          />
        </Field>
        <Field label={t.fields.governorate} name="governorate">
          <Select
            name="governorate"
            options={governorates}
            text={t.governorates}
            choose={t.choose}
          />
        </Field>
        <Field label={t.fields.studentCount} name="studentCount">
          <input
            id="studentCount"
            name="studentCount"
            type="number"
            inputMode="numeric"
            min={1}
            required
          />
        </Field>
        <Field label={t.fields.phone} name="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            dir="ltr"
            autoComplete="tel"
            required
          />
        </Field>
        <Field label={t.fields.email} name="email">
          <input
            id="email"
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
          />
        </Field>
        <div className="demo-submit">
          <button
            type="submit"
            className="btn btn-dark"
            disabled={status === "sending"}
          >
            {status === "sending" ? t.sending : bookDemo}
          </button>
          <p role="status">{messages[status]}</p>
        </div>
      </form>
    </section>
  );
}

function Field({
  label,
  name,
  children,
}: {
  label: string;
  name: string;
  children: ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {children}
    </div>
  );
}

function Select({
  name,
  options,
  text,
  choose,
}: {
  name: string;
  options: readonly string[];
  text: Record<string, string>;
  choose: string;
}) {
  return (
    <select id={name} name={name} defaultValue="" required>
      <option value="" disabled>
        {choose}
      </option>
      {options.map((option) => (
        <option key={option} value={option}>
          {text[option]}
        </option>
      ))}
    </select>
  );
}
