/** Formspree endpoint for the contact form. Override with NEXT_PUBLIC_FORM_ENDPOINT if it ever changes. */
export const FORM_ENDPOINT =
  process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "https://formspree.io/f/xqpbzbor";

/** Key used to hand the (non-sensitive) submission summary to the thank-you page. */
export const SUBMISSION_KEY = "veltrixs:last-submission";
