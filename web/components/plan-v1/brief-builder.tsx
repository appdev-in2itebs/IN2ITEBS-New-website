"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { BriefSheet } from "@/components/plan-v1/brief-sheet";
import {
  briefDate,
  buildBrief,
  changeOptions,
  docAccept,
  docNameOk,
  DOC_MAX_BYTES,
  driverOptions,
  industryOptions,
  MAX_CHANGES,
  regionOptions,
  startOptions,
  type Answers,
  type ChangeId,
  type DriverId,
  type IndustryId,
  type RegionId,
  type StartId,
} from "@/lib/brief";
import { planBuilder as copy } from "@/content/plan-v1";

/** The hubs section asks for a region with this event (hub-picker.tsx). */
export const PLAN_REGION = "plan:region";

type Errors = Partial<Record<"change" | "name" | "email" | "company" | "region" | "document" | "send", string>>;

export function BriefBuilder({ date }: { date: string }) {
  // the server's date paints first; the visitor's own date replaces it after hydration
  const [today, setToday] = useState(date);
  useEffect(() => setToday(briefDate(new Date())), []);
  const [change, setChange] = useState<ChangeId[]>([]);
  const [driver, setDriver] = useState<DriverId | "">("");
  const [start, setStart] = useState<StartId | "">("");
  const [region, setRegion] = useState<RegionId | "">("");
  const [industry, setIndustry] = useState<IndustryId | "">("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [note, setNote] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"edit" | "sending" | "sent">("edit");
  const [receipt, setReceipt] = useState<{ ref: string; docFailed: boolean } | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  const answers: Answers = { change, driver, start, region, industry };
  const brief = useMemo(() => buildBrief(answers), [change, driver, start, region, industry]); // eslint-disable-line react-hooks/exhaustive-deps

  // "Start a brief for this region" in the hubs section
  useEffect(() => {
    const onRegion = (e: Event) => {
      const code = (e as CustomEvent<RegionId>).detail;
      if (regionOptions.some((r) => r.id === code)) setRegion(code);
      document
        .getElementById("brief")
        ?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    window.addEventListener(PLAN_REGION, onRegion);
    return () => window.removeEventListener(PLAN_REGION, onRegion);
  }, []);

  useEffect(() => {
    if (state === "sent") doneRef.current?.focus();
  }, [state]);

  const toggleChange = (id: ChangeId) => {
    setErrors((e) => ({ ...e, change: undefined }));
    setChange((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : list.length < MAX_CHANGES ? [...list, id] : list,
    );
  };

  const pickFile = (f: File | null) => {
    if (!f) return setFile(null);
    if (!docNameOk(f.name)) {
      setErrors((e) => ({ ...e, document: copy.errors.fileType }));
      if (fileInput.current) fileInput.current.value = "";
      return;
    }
    if (f.size > DOC_MAX_BYTES) {
      setErrors((e) => ({ ...e, document: copy.errors.fileSize }));
      if (fileInput.current) fileInput.current.value = "";
      return;
    }
    setErrors((e) => ({ ...e, document: undefined }));
    setFile(f);
  };

  const download = async () => {
    const { briefPdf } = await import("@/lib/brief-pdf");
    const blob = briefPdf(brief, { company, note, document: file?.name });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `In2IT-EBS-brief${company ? `-${company.replace(/[^\w]+/g, "-").replace(/^-|-$/g, "")}` : ""}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Errors = {};
    if (!change.length) next.change = copy.errors.change;
    if (!region) next.region = copy.errors.region;
    if (name.trim().length < 2) next.name = copy.errors.name;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) next.email = copy.errors.email;
    if (company.trim().length < 2) next.company = copy.errors.company;
    if (errors.document) next.document = errors.document;
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    setState("sending");
    const data = new FormData(event.currentTarget);
    data.set("change", change.join(","));
    if (file) data.set("document", file);
    else data.delete("document");
    try {
      const res = await fetch("/api/brief/", { method: "POST", body: data });
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        requestId?: string;
        document?: string;
        error?: string;
      };
      if (!res.ok || !body.ok) throw new Error(body.error || copy.errors.send);
      setReceipt({ ref: (body.requestId ?? "").slice(0, 8).toUpperCase(), docFailed: body.document === "failed" });
      setState("sent");
    } catch (err) {
      // a TypeError is the network failing, and its text is the browser's own ("Failed to fetch")
      const own = err instanceof Error && !(err instanceof TypeError) && err.message;
      setErrors({ send: own || copy.errors.send });
      setState("edit");
    }
  };

  const reset = () => {
    setChange([]);
    setDriver("");
    setStart("");
    setIndustry("");
    setNote("");
    setFile(null);
    setReceipt(null);
    setErrors({});
    setState("edit");
  };

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`pn-err-${k}`} className="pn-error">
        {errors[k]}
      </p>
    ) : null;
  const described = (k: keyof Errors, hint?: string) =>
    [hint, errors[k] ? `pn-err-${k}` : null].filter(Boolean).join(" ") || undefined;

  const sheet = (
    <aside className="pn-builder__sheet" aria-label="Your brief">
      <div className="pn-builder__sticky">
        <BriefSheet brief={brief} company={company.trim()} note={note.trim()} document={file?.name} date={today} />
        <button
          type="button"
          className="pn-btn pn-btn--line pn-builder__download"
          onClick={download}
          disabled={!change.length}
        >
          <DownloadIcon />
          {copy.download}
        </button>
      </div>
    </aside>
  );

  if (state === "sent" && receipt)
    return (
      <div className="pn-builder pn-builder--sent">
        <div className="pn-done" role="status">
          <h3 ref={doneRef} tabIndex={-1} className="sv-h3 pn-done__title">
            {copy.sent.heading}
          </h3>
          <p className="sv-body">{copy.sent.body}</p>
          {receipt.ref ? (
            <p className="pn-done__ref">
              {copy.sent.reference} <span>{receipt.ref}</span>
            </p>
          ) : null}
          {receipt.docFailed ? <p className="pn-error">{copy.sent.documentFailed}</p> : null}
          <div className="pn-done__actions">
            <button type="button" className="pn-btn pn-btn--ink" onClick={download}>
              <DownloadIcon />
              {copy.download}
            </button>
            <button type="button" className="pn-textlink" onClick={reset}>
              {copy.sent.again}
            </button>
          </div>
        </div>
        {sheet}
      </div>
    );

  return (
    <form ref={formRef} className="pn-builder" onSubmit={submit} noValidate>
      <div className="pn-builder__questions">
        {/* 1 What is changing */}
        <fieldset className="pn-step" aria-describedby={described("change", "pn-hint-change")}>
          <legend className="pn-step__legend">
            <span className="pn-step__n" aria-hidden>
              1
            </span>
            {copy.steps.change.legend}
          </legend>
          <p id="pn-hint-change" className="pn-step__hint">
            {copy.steps.change.hint}
          </p>
          <div className="pn-chips">
            {changeOptions.map((o, k) => {
              const on = change.includes(o.id);
              const full = !on && change.length >= MAX_CHANGES;
              return (
                <label key={o.id} className="pn-chip" data-on={on || undefined} data-full={full || undefined}>
                  <input
                    type="checkbox"
                    name="change-pick"
                    value={o.id}
                    checked={on}
                    disabled={full}
                    onChange={() => toggleChange(o.id)}
                    data-field={k === 0 ? "change" : undefined}
                  />
                  <span className="pn-chip__tick" aria-hidden>
                    <svg
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2.5 6.2 5 8.6l4.5-5" />
                    </svg>
                  </span>
                  {o.label}
                </label>
              );
            })}
          </div>
          {err("change")}
        </fieldset>

        {/* 2 What is driving it */}
        <fieldset className="pn-step" aria-describedby="pn-hint-driver">
          <legend className="pn-step__legend">
            <span className="pn-step__n" aria-hidden>
              2
            </span>
            {copy.steps.driver.legend}
          </legend>
          <p id="pn-hint-driver" className="pn-step__hint">
            {copy.steps.driver.hint}
          </p>
          <div className="pn-chips">
            {driverOptions.map((o) => (
              <label key={o.id} className="pn-chip pn-chip--radio" data-on={driver === o.id || undefined}>
                <input
                  type="radio"
                  name="driver"
                  value={o.id}
                  checked={driver === o.id}
                  onChange={() => setDriver(o.id)}
                />
                {o.label}
              </label>
            ))}
          </div>
        </fieldset>

        {/* 3 When */}
        <fieldset className="pn-step">
          <legend className="pn-step__legend">
            <span className="pn-step__n" aria-hidden>
              3
            </span>
            {copy.steps.start.legend}
          </legend>
          <div className="pn-chips">
            {startOptions.map((o) => (
              <label key={o.id} className="pn-chip pn-chip--radio" data-on={start === o.id || undefined}>
                <input
                  type="radio"
                  name="start"
                  value={o.id}
                  checked={start === o.id}
                  onChange={() => setStart(o.id)}
                />
                {o.label}
              </label>
            ))}
          </div>
        </fieldset>

        {/* 4 Where (and the industry, which points some Fast tracks) */}
        <fieldset className="pn-step" aria-describedby={described("region")}>
          <legend className="pn-step__legend">
            <span className="pn-step__n" aria-hidden>
              4
            </span>
            {copy.steps.region.legend}
          </legend>
          <div className="pn-chips">
            {regionOptions.map((o, k) => (
              <label key={o.id} className="pn-chip pn-chip--radio" data-on={region === o.id || undefined}>
                <input
                  type="radio"
                  name="region"
                  value={o.id}
                  checked={region === o.id}
                  onChange={() => {
                    setRegion(o.id);
                    setErrors((e) => ({ ...e, region: undefined }));
                  }}
                  data-field={k === 0 ? "region" : undefined}
                />
                {o.label}
              </label>
            ))}
          </div>
          {err("region")}
          <div className="pn-field pn-field--select">
            <label htmlFor="pn-industry">{copy.steps.industry.label}</label>
            <select
              id="pn-industry"
              name="industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value as IndustryId | "")}
            >
              <option value="">{copy.steps.industry.none}</option>
              {industryOptions.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </fieldset>
      </div>

      {sheet}

      <fieldset className="pn-step pn-builder__contact">
        <legend className="pn-step__legend">
          <span className="pn-step__n" aria-hidden>
            5
          </span>
          {copy.steps.contact.legend}
        </legend>
        <div className="pn-fields">
          <div className="pn-field">
            <label htmlFor="pn-name">{copy.fields.name}</label>
            <input
              id="pn-name"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name || undefined}
              aria-describedby={described("name")}
              data-field="name"
              maxLength={120}
            />
            {err("name")}
          </div>
          <div className="pn-field">
            <label htmlFor="pn-email">{copy.fields.email}</label>
            <input
              id="pn-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!errors.email || undefined}
              aria-describedby={described("email")}
              data-field="email"
              maxLength={254}
            />
            {err("email")}
          </div>
          <div className="pn-field pn-field--wide">
            <label htmlFor="pn-company">{copy.fields.company}</label>
            <input
              id="pn-company"
              name="company"
              autoComplete="organization"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              aria-invalid={!!errors.company || undefined}
              aria-describedby={described("company")}
              data-field="company"
              maxLength={160}
            />
            {err("company")}
          </div>
          <div className="pn-field pn-field--wide">
            <label htmlFor="pn-note">{copy.fields.note}</label>
            <textarea
              id="pn-note"
              name="note"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={3000}
            />
          </div>
          <div className="pn-field pn-field--wide">
            <span className="pn-field__label" id="pn-doc-label">
              {copy.fields.document}
            </span>
            <label
              className="pn-drop"
              data-has={file ? "true" : undefined}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                pickFile(e.dataTransfer.files?.[0] ?? null);
              }}
            >
              <input
                ref={fileInput}
                type="file"
                name="document"
                accept={docAccept}
                aria-labelledby="pn-doc-label"
                aria-describedby={described("document", "pn-doc-hint")}
                onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
                data-field="document"
              />
              <DocIcon />
              <span className="pn-drop__text">{file ? file.name : copy.fields.documentHint}</span>
            </label>
            {file ? (
              <button
                type="button"
                className="pn-textlink pn-drop__remove"
                onClick={() => {
                  setFile(null);
                  if (fileInput.current) fileInput.current.value = "";
                }}
              >
                {copy.fields.documentRemove}
              </button>
            ) : null}
            <span id="pn-doc-hint" className="sr-only">
              {copy.fields.documentHint}
            </span>
            {err("document")}
          </div>
          {/* the honeypot: people never see it */}
          <div className="pn-hp" aria-hidden>
            <label htmlFor="pn-website">Website</label>
            <input id="pn-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
        </div>
        <p className="pn-privacy">
          {copy.privacy.before}
          <a href={copy.privacy.href} className="pn-inline">
            {copy.privacy.link}
          </a>
          .
        </p>
        <div className="pn-send">
          <button
            type="submit"
            className="pn-btn pn-btn--ink"
            disabled={state === "sending"}
            aria-busy={state === "sending" || undefined}
          >
            {state === "sending" ? copy.sending : copy.send}
          </button>
          {errors.send ? (
            <p className="pn-error" role="alert">
              {errors.send}
            </p>
          ) : null}
        </div>
      </fieldset>
    </form>
  );
}

function DownloadIcon() {
  return (
    <svg
      className="pn-icon"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M10 3v10M5.5 8.5 10 13l4.5-4.5M4 16.5h12" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg
      className="pn-drop__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M6 2.75h8.5L19 7.25v14H6z" />
      <path d="M14.5 2.75v4.5H19M9 12h7M9 15.5h7M9 19h4" strokeLinecap="round" />
    </svg>
  );
}
