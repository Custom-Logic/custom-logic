import {
  leadAutoReplyEmail,
  leadNotificationEmail,
  type RenderedEmail,
} from "./email/templates.ts";
import type { LeadInput } from "./validation.ts";

export type EmailAddress = string | { email: string; name: string };

export type EmailMessage = {
  to: EmailAddress | EmailAddress[];
  from: EmailAddress;
  subject: string;
  html?: string;
  text?: string;
  replyTo?: EmailAddress;
};

export type EmailSendResult = { messageId: string };

export interface EmailSender {
  send(message: EmailMessage): Promise<EmailSendResult>;
}

export class EmailError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = "EmailError";
    this.code = code;
  }
}

const DEFAULT_FROM = "notifications@customlogic.tech";
const DEFAULT_FROM_NAME = "Custom Logic SA";
const DEFAULT_SITE_URL = "https://customlogic.tech";

type RuntimeProcess = { env?: Record<string, string | undefined> };

function readEnv(
  env: Record<string, unknown> | undefined,
  key: string,
): string | undefined {
  const fromEnv = env?.[key];
  if (typeof fromEnv === "string" && fromEnv.length > 0) {
    return fromEnv;
  }

  const runtimeProcess = (globalThis as { process?: RuntimeProcess }).process;
  const fromProcess = runtimeProcess?.env?.[key];
  return fromProcess && fromProcess.length > 0 ? fromProcess : undefined;
}

export function getEmail(
  env: Record<string, unknown> = {},
): EmailSender {
  const binding = env.EMAIL as EmailSender | undefined;

  if (!binding) {
    throw new EmailError(
      "E_EMAIL_BINDING_MISSING",
      "The EMAIL binding is not configured.",
    );
  }

  return binding;
}

export async function sendEmail(
  message: EmailMessage,
  sender: EmailSender = getEmail(),
): Promise<EmailSendResult> {
  const hasRecipient = Array.isArray(message.to)
    ? message.to.length > 0
    : Boolean(message.to);

  if (!hasRecipient || (!message.html && !message.text)) {
    throw new EmailError(
      "E_VALIDATION_ERROR",
      "A transactional email needs a recipient and either HTML or text content.",
    );
  }

  try {
    return await sender.send(message);
  } catch (error) {
    if (error instanceof EmailError) throw error;

    if (error instanceof TypeError) {
      throw new EmailError("E_VALIDATION_ERROR", error.message);
    }

    const code =
      error instanceof Error &&
      "code" in error &&
      typeof error.code === "string"
        ? error.code
        : "E_INTERNAL_SERVER_ERROR";
    const errorMessage = error instanceof Error ? error.message : String(error);
    throw new EmailError(code, errorMessage);
  }
}

export type LeadEmailConfig = {
  from: string;
  fromName?: string;
  replyTo?: string;
  notifyTo?: string;
  siteUrl: string;
};

export function getLeadEmailConfig(
  env: Record<string, unknown> = {},
): LeadEmailConfig {
  return {
    from: readEnv(env, "EMAIL_FROM") ?? DEFAULT_FROM,
    fromName: readEnv(env, "EMAIL_FROM_NAME") ?? DEFAULT_FROM_NAME,
    notifyTo: readEnv(env, "LEADS_NOTIFICATION_EMAIL"),
    siteUrl: readEnv(env, "APP_URL") ?? DEFAULT_SITE_URL,
  };
}

export type LeadEmailResult = {
  sent: string[];
  failed: Array<{ recipient: string; code: string }>;
};

export type LeadEmailOptions = Partial<LeadEmailConfig> & {
  sender?: EmailSender;
  env?: Record<string, unknown>;
};

export async function sendLeadEmails(
  lead: LeadInput,
  options: LeadEmailOptions = {},
): Promise<LeadEmailResult> {
  const { sender, env, ...overrides } = options;
  const config = { ...getLeadEmailConfig(env), ...overrides };
  const activeSender = sender ?? getEmail(env);
  const from = {
    email: config.from,
    name: config.fromName?.trim() || DEFAULT_FROM_NAME,
  };
  const replyTo = config.replyTo ?? config.notifyTo ?? config.from;
  const result: LeadEmailResult = { sent: [], failed: [] };

  const messages = [
    {
      recipient: lead.email,
      to: lead.email,
      from,
      replyTo,
      email: leadAutoReplyEmail({
        name: lead.name,
        siteUrl: config.siteUrl,
      }),
    },
  ];

  if (config.notifyTo) {
    messages.push({
      recipient: config.notifyTo,
      to: config.notifyTo,
      from,
      replyTo: lead.email,
      email: leadNotificationEmail(lead, { siteUrl: config.siteUrl }),
    });
  }

  const outcomes = await Promise.allSettled(
    messages.map((message) =>
      sendEmail(
        {
          to: message.to,
          from: message.from,
          replyTo: message.replyTo,
          subject: message.email.subject,
          html: message.email.html,
          text: message.email.text,
        },
        activeSender,
      ),
    ),
  );

  outcomes.forEach((outcome, index) => {
    const recipient = messages[index].recipient;

    if (outcome.status === "fulfilled") {
      result.sent.push(recipient);
      return;
    }

    const code =
      outcome.reason instanceof EmailError
        ? outcome.reason.code
        : "E_INTERNAL_SERVER_ERROR";
    result.failed.push({ recipient, code });
    console.error("Transactional email failed", { recipient, code });
  });

  return result;
}

export { leadAutoReplyEmail, leadNotificationEmail };
export type { RenderedEmail };
