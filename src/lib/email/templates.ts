import type { LeadInput } from "../validation.ts";

export type RenderedEmail = {
  subject: string;
  html: string;
  text: string;
};

const DISCLAIMER =
  "Custom Logic SA is an independent software company. It is not affiliated with, endorsed by, or an official portal of any government body, regulator, or third-party platform.";

const BRAND = "Custom Logic SA";
const BRAND_COLOR = "#0B3D2E";
const BRAND_LOGO_URL = "https://customlogic.tech/assets/og/custom-logic-logo.png";

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character] ?? character,
  );
}

function paragraph(value: string): string {
  return `<p style="margin:0 0 16px;line-height:1.6;color:#334155;">${value}</p>`;
}

function layout(heading: string, bodyHtml: string): string {
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;background:#f1f5f9;padding:24px;font-family:Arial,Helvetica,sans-serif;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:32px;">
      <div style="margin:0 0 20px;padding-bottom:16px;border-bottom:3px solid ${BRAND_COLOR};">
        <img src="${BRAND_LOGO_URL}" alt="${escapeHtml(BRAND)}" width="36" height="36" style="display:inline-block;vertical-align:middle;border-radius:8px;margin-right:10px;">
        <span style="display:inline-block;vertical-align:middle;font-size:15px;font-weight:700;letter-spacing:0.02em;color:${BRAND_COLOR};">${escapeHtml(BRAND)}</span>
      </div>
      <h1 style="margin:0 0 16px;font-size:20px;line-height:1.3;color:#0f172a;">${escapeHtml(heading)}</h1>
      ${bodyHtml}
      <p style="margin:24px 0 0;border-top:1px solid #e2e8f0;padding-top:16px;font-size:12px;line-height:1.5;color:#64748b;">${escapeHtml(DISCLAIMER)}</p>
    </div>
  </body>
</html>`;
}

export function leadAutoReplyEmail(input: {
  name?: string | null;
  siteUrl: string;
}): RenderedEmail {
  const greeting = input.name ? `Hi ${input.name},` : "Hi,";
  const siteUrl = input.siteUrl.replace(/\/$/, "");

  return {
    subject: `We received your message — ${BRAND}`,
    html: layout(
      "Thanks for getting in touch",
      [
        paragraph(escapeHtml(greeting)),
        paragraph(
          "We have received your message and a member of our team will reply as soon as possible.",
        ),
        paragraph(
          `In the meantime you can review our services at <a href="${escapeHtml(siteUrl)}/services/" style="color:#0f172a;font-weight:600;">${escapeHtml(siteUrl)}/services/</a>.`,
        ),
        paragraph("Regards,<br />The Custom Logic SA team"),
      ].join(""),
    ),
    text: [
      greeting,
      "",
      "We have received your message and a member of our team will reply as soon as possible.",
      "",
      `Services: ${siteUrl}/services/`,
      "",
      "Regards,",
      "The Custom Logic SA team",
      "",
      DISCLAIMER,
    ].join("\n"),
  };
}

export function leadNotificationEmail(
  lead: LeadInput,
  input: { siteUrl: string },
): RenderedEmail {
  const name = lead.name?.trim() || "Unknown";
  const rows: Array<[string, string]> = [
    ["Name", name],
    ["Email", lead.email],
    ["Phone", lead.phone?.trim() || "Not provided"],
    ["Company", lead.company?.trim() || "Not provided"],
    ["Interest", lead.intent?.trim() || "Not provided"],
    ["Scale", lead.scale?.trim() || "Not provided"],
    ["Timeline", lead.timeline?.trim() || "Not provided"],
    ["Source", lead.source],
    ["Message", lead.message?.trim() || "No message"],
  ];

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><th align="left" style="padding:6px 12px 6px 0;vertical-align:top;font-size:13px;color:#64748b;font-weight:500;">${escapeHtml(label)}</th><td style="padding:6px 0;font-size:14px;color:#0f172a;">${escapeHtml(value).replace(/\n/g, "<br />")}</td></tr>`,
    )
    .join("");

  return {
    subject: `New lead: ${name} — ${BRAND}`,
    html: layout(
      "New website lead",
      [
        `<table style="width:100%;border-collapse:collapse;margin:0 0 16px;">${htmlRows}</table>`,
        paragraph(
          `Reply directly to this email to respond to the lead. Site: <a href="${escapeHtml(input.siteUrl)}" style="color:#0f172a;font-weight:600;">${escapeHtml(input.siteUrl)}</a>`,
        ),
      ].join(""),
    ),
    text: [
      "New website lead",
      "",
      ...rows.map(([label, value]) => `${label}: ${value}`),
      "",
      `Site: ${input.siteUrl}`,
      "",
      DISCLAIMER,
    ].join("\n"),
  };
}


