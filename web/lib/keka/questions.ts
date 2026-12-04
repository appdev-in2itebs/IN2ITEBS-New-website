import type { KekaField } from "./client";

/**
 * A Keka job's own application questions on our apply form.
 *
 * Keka refuses a candidate unless every required field of the job's application form is sent
 * ("Required field expectedSalary not found in candidadate details"), so the sync stores each job's
 * fields (job_openings.keka_fields), the form asks them, the apply route checks and saves the answers
 * (job_applications.keka_answers), and forwarding sends them in the shape Keka takes. Checked against
 * in2itebs.keka.com on 3 Dec 2026: money as ["INR", 1200000], numbers and text as strings, a choice
 * as the option id.
 */
export type KekaAnswers = Record<string, string | string[]>;

/** Asked by the base form already (name, email, phone), so not repeated. */
const ON_BASE_FORM = new Set(["firstName", "lastName", "middleName", "email", "phone"]);
const MONEY = new Set(["expectedSalary", "currentSalary"]);

export const FIELD_PREFIX = "kq_";

export type QuestionKind = "choice" | "multi" | "number" | "money" | "text";

export function questionKind(f: KekaField): QuestionKind {
  if (MONEY.has(f.id)) return "money";
  if (f.id === "workExperience") return "number";
  if (f.fieldOptions.length) return f.fieldType === 4 || f.fieldType === 6 ? "multi" : "choice";
  if (f.fieldType === 9) return "number";
  return "text";
}

/** The questions the apply form shows for a Keka role, in Keka's order. */
export function formQuestions(fields: KekaField[] | null | undefined): KekaField[] {
  return (fields ?? []).filter((f) => !ON_BASE_FORM.has(f.id));
}

/** The label a candidate sees. */
export function questionLabel(f: KekaField): string {
  if (f.id === "expectedSalary") return "Expected salary (INR per year)";
  if (f.id === "currentSalary") return "Current salary (INR per year)";
  if (f.id === "workExperience") return "Total experience (in years)";
  return f.fieldName;
}

/**
 * The answers from the submitted form, checked against the job's fields: every required one present,
 * choices only from Keka's options, numbers numeric. Returns an error a candidate can act on.
 */
export function readAnswers(
  form: { getAll(name: string): unknown[] },
  fields: KekaField[] | null | undefined,
): { answers: KekaAnswers; error?: string } {
  const answers: KekaAnswers = {};
  for (const f of formQuestions(fields)) {
    const kind = questionKind(f);
    const raw = form
      .getAll(`${FIELD_PREFIX}${f.id}`)
      .filter((v): v is string => typeof v === "string")
      .map((v) => v.trim())
      .filter(Boolean);
    const label = questionLabel(f);
    if (!raw.length) {
      if (f.required) return { answers, error: `Please answer "${label}".` };
      continue;
    }
    if (kind === "multi" || kind === "choice") {
      const allowed = new Set(f.fieldOptions.map((o) => o.id));
      const picked = [...new Set(raw)].filter((v) => allowed.has(v));
      if (!picked.length) return { answers, error: `Please choose an option for "${label}".` };
      answers[f.id] = kind === "multi" ? picked : picked[0];
      continue;
    }
    const value = raw[0].slice(0, 500);
    if (kind === "number" || kind === "money") {
      const n = Number(value.replace(/,/g, ""));
      const max = kind === "money" ? 1_000_000_000 : 100_000;
      if (!Number.isFinite(n) || n < 0 || n > max) return { answers, error: `Please enter a number for "${label}".` };
      answers[f.id] = String(n);
      continue;
    }
    answers[f.id] = value;
  }
  return { answers };
}

/** The answers in the shape Keka's create-candidate call takes, for the fields the job still has. */
export function toKekaExtra(answers: KekaAnswers | null | undefined, fields: KekaField[] | null | undefined) {
  const extra: Record<string, unknown> = {};
  const byId = new Map((fields ?? []).map((f) => [f.id, f]));
  for (const [id, value] of Object.entries(answers ?? {})) {
    if (ON_BASE_FORM.has(id)) continue;
    const f = byId.get(id);
    const kind = f ? questionKind(f) : MONEY.has(id) ? "money" : "text";
    if (kind === "money") extra[id] = ["INR", Number(value)];
    else if (id === "workExperience") {
      const years = Number(value);
      extra[id] = [Math.floor(years), Math.round((years % 1) * 12)];
    } else if (kind === "multi") extra[id] = Array.isArray(value) ? value : [value];
    else extra[id] = Array.isArray(value) ? value[0] : value;
  }
  return extra;
}

/** Answers as "Question: answer" lines for HR in Admin and the alert email. */
export function answerLines(answers: KekaAnswers | null | undefined, fields: KekaField[] | null | undefined) {
  const byId = new Map((fields ?? []).map((f) => [f.id, f]));
  return Object.entries(answers ?? {}).map(([id, value]) => {
    const f = byId.get(id);
    const label = f ? questionLabel(f) : id;
    const names = (Array.isArray(value) ? value : [value]).map(
      (v) => f?.fieldOptions.find((o) => o.id === v)?.value ?? v,
    );
    return `${label}: ${names.join(", ")}`;
  });
}

/** One answer as text (the option's words for a choice), for the first field whose name matches. */
export function answerText(
  answers: KekaAnswers | null | undefined,
  fields: KekaField[] | null | undefined,
  match: RegExp,
): string | null {
  const f = (fields ?? []).find((x) => match.test(x.id) || match.test(x.fieldName));
  const v = f ? answers?.[f.id] : undefined;
  if (!f || v == null) return null;
  return (Array.isArray(v) ? v : [v]).map((x) => f.fieldOptions.find((o) => o.id === x)?.value ?? x).join(", ");
}
