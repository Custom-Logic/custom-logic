import { getEmail, sendLeadEmails, type EmailSender } from "./lib/email.ts";
import { validateLead } from "./lib/validation.ts";

type KvStore = {
  put(
    key: string,
    value: string,
    options?: { expirationTtl?: number },
  ): Promise<void>;
};

type AssetsFetcher = {
  fetch(request: Request): Promise<Response>;
};

type WorkerEnv = {
  ASSETS: AssetsFetcher;
  EMAIL?: EmailSender;
  LEADS?: KvStore;
  EMAIL_FROM?: string;
  LEADS_NOTIFICATION_EMAIL?: string;
  APP_URL?: string;
};

const LEAD_TTL_SECONDS = 60 * 60 * 24 * 365;

function json(body: unknown, status = 200, headers?: HeadersInit): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...headers,
    },
  });
}

async function handleLead(
  request: Request,
  env: WorkerEnv,
): Promise<Response> {
  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, 405, { Allow: "POST" });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "Invalid input" }, 400);
  }

  const honeypot = (body as Record<string, unknown>).website;
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return json({ ok: true }, 201);
  }

  const parsed = validateLead(body);
  if (!parsed.success) {
    return json({ error: "Invalid input", issues: parsed.issues }, 400);
  }

  if (!env.LEADS) {
    console.error("LEADS KV binding is not configured");
    return json({ error: "Could not save your details" }, 500);
  }

  const id = crypto.randomUUID();
  const stored = {
    id,
    createdAt: new Date().toISOString(),
    ...parsed.lead,
  };

  try {
    await env.LEADS.put(`lead:${id}`, JSON.stringify(stored), {
      expirationTtl: LEAD_TTL_SECONDS,
    });
  } catch (error) {
    console.error("Failed to save lead", error);
    return json({ error: "Could not save your details" }, 500);
  }

  let emailResult: Awaited<ReturnType<typeof sendLeadEmails>> | undefined;
  try {
    emailResult = await sendLeadEmails(parsed.lead, {
      sender: getEmail(env as unknown as Record<string, unknown>),
      env: env as unknown as Record<string, unknown>,
    });
  } catch (error) {
    console.error("Failed to send lead notification emails", error);
  }

  if (emailResult) {
    try {
      await env.LEADS.put(
        `lead:${id}`,
        JSON.stringify({ ...stored, email: emailResult }),
        { expirationTtl: LEAD_TTL_SECONDS },
      );
    } catch (error) {
      console.error("Failed to record lead email status", error);
    }
  }

  return json(
    { id, emailFailed: emailResult ? emailResult.failed.length > 0 : true },
    201,
  );
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/leads") {
      return handleLead(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
