/**
 * Shared validation for the Support form and the Custom Services Quote form.
 * Validated in the browser for instant feedback and again on the server in /api/contact.
 */

export const TOPICS = [
  "Question about a feature",
  "Something is not working",
  "Help with setup",
  "License or delivery inquiry",
  "Other",
] as const;

export type Topic = (typeof TOPICS)[number];

export const QUOTE_THEMES = [
  "Mirel (by Aurelle Studio)",
  "Existing Shopify Theme (Dawn / Theme Store)",
  "Custom Build From Scratch",
  "Not decided yet",
] as const;

export const QUOTE_SERVICES = [
  "Full Bespoke Store Design & Build (From €690)",
  "Custom Theme Modifications & Liquid Engineering",
  "Mirel Theme Installation & Launch Setup (€199)",
  "Speed, Accessibility & Metafield Architecture",
] as const;

export const QUOTE_BUDGETS = [
  "€199 (Mirel Guided Setup)",
  "€690 – €1,500",
  "€1,500 – €3,500",
  "€3,500+",
  "Not sure yet",
] as const;

export const LIMITS = {
  name: 100,
  email: 200,
  store: 200,
  messageMin: 10,
  message: 5000,
} as const;

export type ContactFields = {
  name: string;
  email: string;
  store: string;
  topic: string;
  message: string;
};

export type QuoteFields = {
  name: string;
  email: string;
  store: string;
  theme: string;
  service: string;
  budget: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof ContactFields, string>>;
export type QuoteFieldErrors = Partial<Record<keyof QuoteFields, string>>;

const EMAIL = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/;

/** Returns an error message per invalid field; an empty object means the support message can be sent. */
export function validateContact(fields: ContactFields): FieldErrors {
  const errors: FieldErrors = {};
  const name = fields.name.trim();
  const email = fields.email.trim();
  const store = fields.store.trim();
  const message = fields.message.trim();

  if (!name) errors.name = "Enter your name.";
  else if (name.length > LIMITS.name) errors.name = `Use ${LIMITS.name} characters or fewer.`;

  if (!email) errors.email = "Enter your email address.";
  else if (!EMAIL.test(email) || email.length > LIMITS.email) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }

  if (store.length > LIMITS.store || /[\r\n]/.test(store)) {
    errors.store = "Enter your store address on one line, like your-store.myshopify.com.";
  }

  if (!(TOPICS as readonly string[]).includes(fields.topic)) errors.topic = "Choose a topic.";

  if (message.length < LIMITS.messageMin) {
    errors.message = `Write at least ${LIMITS.messageMin} characters so we can help.`;
  } else if (message.length > LIMITS.message) {
    errors.message = `Use ${LIMITS.message} characters or fewer.`;
  }

  return errors;
}

/** Returns an error message per invalid field for Custom Services quote requests. */
export function validateQuote(fields: QuoteFields): QuoteFieldErrors {
  const errors: QuoteFieldErrors = {};
  const name = fields.name.trim();
  const email = fields.email.trim();
  const store = fields.store.trim();
  const message = fields.message.trim();

  if (!name) errors.name = "Enter your name.";
  else if (name.length > LIMITS.name) errors.name = `Use ${LIMITS.name} characters or fewer.`;

  if (!email) errors.email = "Enter your email address.";
  else if (!EMAIL.test(email) || email.length > LIMITS.email) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }

  if (store.length > LIMITS.store || /[\r\n]/.test(store)) {
    errors.store = "Enter your store address on one line, like your-store.myshopify.com.";
  }

  if (!(QUOTE_THEMES as readonly string[]).includes(fields.theme)) {
    errors.theme = "Choose a theme option.";
  }

  if (!(QUOTE_SERVICES as readonly string[]).includes(fields.service)) {
    errors.service = "Choose a service type.";
  }

  if (!(QUOTE_BUDGETS as readonly string[]).includes(fields.budget)) {
    errors.budget = "Choose an estimated budget range.";
  }

  if (message.length < LIMITS.messageMin) {
    errors.message = `Share at least ${LIMITS.messageMin} characters about your project.`;
  } else if (message.length > LIMITS.message) {
    errors.message = `Use ${LIMITS.message} characters or fewer.`;
  }

  return errors;
}
