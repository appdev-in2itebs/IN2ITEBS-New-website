/**
 * Where the ECC maintenance quiz (components/interactive/ecc-maintenance-checker.tsx) leaves its
 * answers for the contact form (components/forms/demo-form.tsx).
 *
 * Session storage, not the address: the summary stays in this browser tab, never appears in a
 * shared link, and reaches us only if the visitor sends the form (review, 1 December 2026).
 */
export const ECC_QUIZ_KEY = "in2it:ecc-quiz";
