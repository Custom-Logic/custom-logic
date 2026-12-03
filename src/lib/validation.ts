export type LeadInput = {
  email: string;
  source: string;
  name?: string | null;
  phone?: string | null;
  company?: string | null;
  message?: string | null;
  intent?: string | null;
  scale?: string | null;
  timeline?: string | null;
};

export type LeadValidationIssue = {
  path: string;
  message: string;
};

export type LeadValidationResult =
  | { success: true; lead: LeadInput }
  | { success: false; issues: LeadValidationIssue[] };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isTrue(value: unknown): boolean {
  return value === true || value === "true" || value === "on" || value === "1";
}

export function validateLead(input: unknown): LeadValidationResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return {
      success: false,
      issues: [{ path: "", message: "Expected a JSON object." }],
    };
  }

  const raw = input as Record<string, unknown>;
  const issues: LeadValidationIssue[] = [];

  const name = text(raw.name);
  const company = text(raw.company);
  const email = text(raw.email);
  const phone = text(raw.phone);
  const intent = text(raw.intent);
  const message = text(raw.problem ?? raw.message);
  const scale = text(raw.scale);
  const timeline = text(raw.timeline);
  const source = text(raw.source) || "website";

  if (!name) issues.push({ path: "name", message: "Name is required." });
  if (!company) issues.push({ path: "company", message: "Company is required." });
  if (!email) {
    issues.push({ path: "email", message: "Email is required." });
  } else if (!EMAIL_PATTERN.test(email)) {
    issues.push({ path: "email", message: "Enter a valid email address." });
  }
  if (!intent) issues.push({ path: "intent", message: "Enquiry type is required." });
  if (!message) {
    issues.push({ path: "problem", message: "A problem or opportunity is required." });
  }
  if (!scale) {
    issues.push({ path: "scale", message: "Expected scale is required." });
  }
  if (!timeline) {
    issues.push({ path: "timeline", message: "Desired timeline is required." });
  }
  if (!isTrue(raw.consent)) {
    issues.push({ path: "consent", message: "Consent is required." });
  }

  if (email.length > 254) {
    issues.push({ path: "email", message: "Email is too long." });
  }
  if (name.length > 200) {
    issues.push({ path: "name", message: "Name is too long." });
  }
  if (company.length > 200) {
    issues.push({ path: "company", message: "Company is too long." });
  }
  if (message.length > 8000) {
    issues.push({ path: "problem", message: "Message is too long." });
  }

  if (issues.length > 0) {
    return { success: false, issues };
  }

  return {
    success: true,
    lead: {
      name,
      company,
      email,
      phone: phone || null,
      message,
      intent,
      scale,
      timeline,
      source,
    },
  };
}
