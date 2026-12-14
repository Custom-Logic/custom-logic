import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  EmailError,
  getEmail,
  sendEmail,
  sendLeadEmails,
  type EmailMessage,
  type EmailSender,
} from "../src/lib/email.ts";
import {
  leadAutoReplyEmail,
  leadNotificationEmail,
} from "../src/lib/email/templates.ts";

function captureSender(): EmailSender & { messages: EmailMessage[] } {
  const messages: EmailMessage[] = [];

  return {
    messages,
    async send(message) {
      messages.push(message);
      return { messageId: `msg-${messages.length}` };
    },
  };
}

function failingSender(code: string): EmailSender {
  return {
    async send() {
      throw Object.assign(new Error("send failed"), { code });
    },
  };
}

const lead = {
  email: "guard@example.co.za",
  source: "website",
  name: "Thabo Mokoena",
  phone: "082 000 0000",
  company: "Acme Security",
  message: "Please help with a roster check.",
};

const config = {
  from: "notifications@customlogic.tech",
  replyTo: "leads@customlogic.tech",
  notifyTo: "leads@customlogic.tech",
  siteUrl: "https://customlogic.tech",
};

describe("transactional email sender", () => {
  it("sends a valid message through the binding", async () => {
    const sender = captureSender();
    const result = await sendEmail(
      {
        to: "guard@example.co.za",
        from: config.from,
        subject: "Hello",
        text: "Hello there",
      },
      sender,
    );

    assert.equal(result.messageId, "msg-1");
    assert.equal(sender.messages.length, 1);
    assert.equal(sender.messages[0].subject, "Hello");
  });

  it("rejects a message without content", async () => {
    const sender = captureSender();

    await assert.rejects(
      () =>
        sendEmail(
          { to: "guard@example.co.za", from: config.from, subject: "Empty" },
          sender,
        ),
      (error: unknown) =>
        error instanceof EmailError && error.code === "E_VALIDATION_ERROR",
    );
    assert.equal(sender.messages.length, 0);
  });

  it("rejects a message without a recipient", async () => {
    const sender = captureSender();

    await assert.rejects(
      () =>
        sendEmail(
          {
            to: [],
            from: config.from,
            subject: "No recipients",
            text: "Body",
          },
          sender,
        ),
      (error: unknown) =>
        error instanceof EmailError && error.code === "E_VALIDATION_ERROR",
    );
  });

  it("maps binding error codes to EmailError", async () => {
    await assert.rejects(
      () =>
        sendEmail(
          {
            to: "guard@example.co.za",
            from: config.from,
            subject: "Rate limited",
            text: "Too many",
          },
          failingSender("E_RATE_LIMIT_EXCEEDED"),
        ),
      (error: unknown) =>
        error instanceof EmailError &&
        error.code === "E_RATE_LIMIT_EXCEEDED",
    );
  });

  it("maps TypeError to a validation error", async () => {
    const sender: EmailSender = {
      async send() {
        throw new TypeError("Invalid recipient");
      },
    };

    await assert.rejects(
      () =>
        sendEmail(
          { to: "guard@example.co.za", from: config.from, subject: "x", text: "y" },
          sender,
        ),
      (error: unknown) =>
        error instanceof EmailError && error.code === "E_VALIDATION_ERROR",
    );
  });

  it("throws when the EMAIL binding is missing", () => {
    assert.throws(
      () => getEmail({}),
      (error: unknown) =>
        error instanceof EmailError && error.code === "E_EMAIL_BINDING_MISSING",
    );
  });
});

describe("lead emails", () => {
  it("sends an auto-reply and an operator notification", async () => {
    const sender = captureSender();
    const result = await sendLeadEmails(lead, { ...config, sender });

    assert.deepEqual(
      result.sent.slice().sort(),
      [lead.email, config.notifyTo].sort(),
    );
    assert.deepEqual(result.failed, []);
    assert.equal(sender.messages.length, 2);

    const autoReply = sender.messages.find((message) =>
      message.subject.startsWith("We received"),
    );
    assert.ok(autoReply);
    assert.equal(autoReply.to, lead.email);
    assert.equal(autoReply.replyTo, config.replyTo);
    assert.deepEqual(autoReply.from, {
      email: config.from,
      name: "Custom Logic SA",
    });

    const notification = sender.messages.find((message) =>
      message.subject.startsWith("New lead"),
    );
    assert.ok(notification);
    assert.equal(notification.to, config.notifyTo);
    assert.equal(notification.replyTo, lead.email);
    assert.deepEqual(notification.from, {
      email: config.from,
      name: "Custom Logic SA",
    });
  });

  it("skips the operator notification when no recipient is configured", async () => {
    const sender = captureSender();
    const result = await sendLeadEmails(lead, {
      ...config,
      notifyTo: undefined,
      sender,
    });

    assert.deepEqual(result.sent, [lead.email]);
    assert.equal(sender.messages.length, 1);
  });

  it("keeps other sends alive when one recipient fails", async () => {
    const messages: EmailMessage[] = [];
    const sender: EmailSender = {
      async send(message) {
        messages.push(message);
        if (message.to === lead.email) {
          throw Object.assign(new Error("bounced"), {
            code: "E_DELIVERY_FAILED",
          });
        }
        return { messageId: "msg-ok" };
      },
    };

    const originalError = console.error;
    console.error = () => {};
    try {
      const result = await sendLeadEmails(lead, { ...config, sender });

      assert.deepEqual(result.sent, [config.notifyTo]);
      assert.deepEqual(result.failed, [
        { recipient: lead.email, code: "E_DELIVERY_FAILED" },
      ]);
      assert.equal(messages.length, 2);
    } finally {
      console.error = originalError;
    }
  });

  it("escapes untrusted lead input in HTML", () => {
    const rendered = leadAutoReplyEmail({
      name: "<script>alert(1)</script>",
      siteUrl: config.siteUrl,
    });
    assert.ok(rendered.html.includes("&lt;script&gt;"));
    assert.ok(!rendered.html.includes("<script>alert(1)</script>"));

    const notification = leadNotificationEmail(
      {
        ...lead,
        message: "<b>urgent</b>",
      },
      { siteUrl: config.siteUrl },
    );
    assert.ok(notification.html.includes("&lt;b&gt;urgent&lt;/b&gt;"));
  });
});

describe("transactional templates", () => {
  it("includes the independence disclaimer in every lead template", () => {
    const rendered = [
      leadAutoReplyEmail({ siteUrl: config.siteUrl }),
      leadNotificationEmail(lead, { siteUrl: config.siteUrl }),
    ];

    for (const email of rendered) {
      assert.ok(email.text.includes("independent"));
      assert.ok(email.html.includes("independent"));
      assert.ok(email.html.includes("custom-logic-logo.png"));
      assert.ok(email.html.includes("Custom Logic SA"));
    }
  });
});
