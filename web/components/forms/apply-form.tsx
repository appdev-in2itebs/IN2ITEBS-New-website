"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { KekaField } from "@/lib/keka/client";
import { FIELD_PREFIX, questionKind, questionLabel } from "@/lib/keka/questions";

/** The careers application: details plus a CV (PDF or Word, up to 5 MB), posted to /api/apply. */
export function ApplyForm({
  openingId,
  title,
  questions = [],
}: {
  openingId: string;
  title: string;
  /** A Keka role's own application questions (lib/keka/questions.ts formQuestions); Keka requires them. */
  questions?: KekaField[];
}) {
  // Keka asks salary and notice in its own words; the generic boxes would ask them twice.
  const kekaAsks = questions.length > 0;
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [cvName, setCvName] = useState("");
  const done = useRef<HTMLDivElement>(null);
  // The form is much taller than the thank-you message, so bring the message back into view.
  useEffect(() => {
    if (state !== "done") return;
    done.current?.focus({ preventScroll: true });
    done.current?.scrollIntoView({ block: "center" });
  }, [state]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const cv = form.get("cv");
    if (cv instanceof File && cv.size > 5 * 1024 * 1024)
      return setError(
        `Your CV is ${(cv.size / 1024 / 1024).toFixed(1)} MB. Please upload a PDF or Word file under 5 MB.`,
      );
    if (cv instanceof File && cv.size > 0 && !/\.(pdf|docx?)$/i.test(cv.name))
      return setError("Please upload your CV as a PDF, DOC or DOCX file under 5 MB.");
    setState("sending");
    try {
      const res = await fetch("/api/apply/", { method: "POST", body: form });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "We could not send your application. Please try again.");
        setState("idle");
        return;
      }
      setState("done");
    } catch {
      setError("We could not reach the server. Please check your connection and try again.");
      setState("idle");
    }
  }

  if (state === "done")
    return (
      <div ref={done} tabIndex={-1} role="status" className="jb-done">
        <h3 className="sv-h3">Thank you for applying.</h3>
        <p className="sv-body">
          Our HR team has your application for {title} and will contact you if your profile fits the role.
        </p>
        <Link href="/careers/#roles" className="av-u">
          View other open roles
        </Link>
      </div>
    );

  return (
    <form onSubmit={onSubmit} data-apply-form className="jb-form">
      <input type="hidden" name="openingId" value={openingId} />
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className="hidden" aria-hidden>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="jb-form__grid">
        <label className="jb-field">
          <span>Full name</span>
          <input name="name" required minLength={2} maxLength={120} autoComplete="name" />
        </label>
        <label className="jb-field">
          <span>Email</span>
          <input name="email" type="email" required maxLength={254} autoComplete="email" />
        </label>
        <label className="jb-field">
          <span>Phone</span>
          <input name="phone" type="tel" required minLength={6} maxLength={40} autoComplete="tel" />
        </label>
        <label className="jb-field">
          <span>
            Current location <span className="jb-optional">(optional)</span>
          </span>
          <input name="location" maxLength={120} autoComplete="address-level2" />
        </label>
        <label className="jb-field">
          <span>
            Current role and company <span className="jb-optional">(optional)</span>
          </span>
          <input name="currentRole" maxLength={160} />
        </label>
        <label className="jb-field">
          <span>
            LinkedIn profile <span className="jb-optional">(optional)</span>
          </span>
          <input name="linkedinUrl" type="url" maxLength={300} placeholder="https://www.linkedin.com/in/…" />
        </label>
        {kekaAsks ? null : (
          <>
            <label className="jb-field">
              <span>
                Notice period <span className="jb-optional">(optional)</span>
              </span>
              <input name="noticePeriod" maxLength={60} placeholder="e.g. 30 days" />
            </label>
            <label className="jb-field">
              <span>
                Expected annual salary (CTC) <span className="jb-optional">(optional)</span>
              </span>
              <input name="expectedCtc" maxLength={60} />
            </label>
          </>
        )}
      </div>
      {kekaAsks ? (
        <fieldset>
          <legend className="jb-form__legend">Questions for this role</legend>
          <div className="jb-form__grid">
            {questions.map((q) => (
              <KekaQuestion key={q.id} q={q} />
            ))}
          </div>
        </fieldset>
      ) : null}
      <label className="jb-field">
        <span>
          Cover note <span className="jb-optional">(optional)</span>
        </span>
        <textarea name="coverNote" rows={4} maxLength={3000} />
      </label>
      <label className="jb-field">
        <span>CV</span>
        <span className="jb-file" data-has={cvName ? "" : undefined}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path
              d="M12 16V5m0 0L8 9m4-4 4 4M5 15v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="jb-file__text">{cvName || "Choose a PDF or Word file, up to 5 MB"}</span>
          <input
            name="cv"
            type="file"
            required
            onChange={(e) => setCvName(e.target.files?.[0]?.name ?? "")}
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          />
        </span>
      </label>
      <label className="jb-consent">
        <input name="consent" type="checkbox" value="yes" required />
        <span>
          I agree that In2IT EBS may store my details and CV to consider me for this and similar roles, as described in
          the{" "}
          <Link href="/legal/privacy-policy/" className="jb-inline">
            Privacy Notice
          </Link>
          .
        </span>
      </label>
      {error ? (
        <p role="alert" className="jb-error">
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={state === "sending"} className="sv-btn sv-btn--ink">
        {state === "sending" ? "Sending…" : "Submit application"}
      </button>
    </form>
  );
}

/** One Keka question: a dropdown, tick boxes, a number or a text box, as Keka's field type says. */
function KekaQuestion({ q }: { q: KekaField }) {
  const name = `${FIELD_PREFIX}${q.id}`;
  const label = (
    <span>
      {questionLabel(q)}
      {q.required ? null : <span className="jb-optional"> (optional)</span>}
    </span>
  );
  const kind = questionKind(q);
  if (kind === "multi")
    return (
      <fieldset className="jb-field jb-form__wide">
        <legend>{label}</legend>
        <div className="jb-ticks">
          {q.fieldOptions.map((o) => (
            <label key={o.id} className="jb-tick">
              <input type="checkbox" name={name} value={o.id} />
              {o.value}
            </label>
          ))}
        </div>
      </fieldset>
    );
  if (kind === "choice")
    return (
      <label className="jb-field">
        {label}
        <select name={name} required={q.required} defaultValue="">
          <option value="" disabled>
            Choose…
          </option>
          {q.fieldOptions.map((o) => (
            <option key={o.id} value={o.id}>
              {o.value}
            </option>
          ))}
        </select>
      </label>
    );
  if (kind === "number" || kind === "money")
    return (
      <label className="jb-field">
        {label}
        <input
          name={name}
          type="number"
          inputMode="numeric"
          min={0}
          step={kind === "money" ? 1000 : "any"}
          required={q.required}
          placeholder={kind === "money" ? "e.g. 1200000" : undefined}
        />
      </label>
    );
  return (
    <label className="jb-field">
      {label}
      <input name={name} required={q.required} maxLength={500} />
    </label>
  );
}
