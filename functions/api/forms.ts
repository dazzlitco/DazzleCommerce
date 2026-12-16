// Cloudflare Pages Function: POST /api/forms
// Receives every website form submission and emails it via Resend.
// Env vars (Cloudflare Pages → Settings → Environment variables):
//   RESEND_API_KEY  (secret, required)
//   FORM_TO_EMAIL   (optional, comma-separated list,
//                    default hello@dazzlecommerce.com,anjamjaved1@yahoo.com)
//   FORM_FROM_EMAIL (optional, default onboarding@resend.dev sender;
//                    set to a verified-domain sender once the domain is
//                    verified in Resend, e.g.
//                    "Dazzle Commerce Website <forms@dazzlecommerce.com>")
// See FORMS-SETUP.md at the repo root.

interface Env {
  RESEND_API_KEY?: string;
  FORM_TO_EMAIL?: string;
  FORM_FROM_EMAIL?: string;
  APPS_SCRIPT_URL?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
  waitUntil: (promise: Promise<unknown>) => void;
}

const FORM_SUBJECTS: Record<string, string> = {
  contact: "New contact form submission — Dazzle Commerce",
  careers: "New careers application — Dazzle Commerce",
  proposal: "New proposal request — Dazzle Commerce",
  "strategy-call": "New strategy call booking — Dazzle Commerce",
  audit: "New eCommerce audit request — Dazzle Commerce",
  "blog-newsletter": "New Margin Memo signup (blog) — Dazzle Commerce",
  register: "New free account registration — Dazzle Commerce",
  "footer-newsletter": "New Margin Memo signup (footer) — Dazzle Commerce",
};

const MAX_BODY_BYTES = 6 * 1024 * 1024;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const MAX_FIELDS = 40;
const MAX_FIELD_LENGTH = 10000;
const ALLOWED_FILE_EXTENSIONS = [".pdf", ".doc", ".docx"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fieldLabel(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function toBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return json(413, { ok: false, error: "payload_too_large" });
  }

  let formId = "";
  let honeypot = "";
  let fields: Record<string, unknown> = {};
  let file: File | null = null;

  const contentType = request.headers.get("content-type") || "";
  try {
    if (contentType.includes("multipart/form-data")) {
      const data = await request.formData();
      formId = String(data.get("form") || "");
      honeypot = String(data.get("honeypot") || "");
      const rawFields = data.get("fields");
      fields = rawFields ? JSON.parse(String(rawFields)) : {};
      const uploaded = data.get("file");
      if (uploaded && typeof uploaded !== "string" && uploaded.size > 0) {
        file = uploaded;
      }
    } else {
      const body = (await request.json()) as {
        form?: unknown;
        honeypot?: unknown;
        fields?: unknown;
      };
      formId = String(body.form || "");
      honeypot = String(body.honeypot || "");
      fields =
        body.fields && typeof body.fields === "object"
          ? (body.fields as Record<string, unknown>)
          : {};
    }
  } catch {
    return json(400, { ok: false, error: "invalid_payload" });
  }

  // Honeypot filled = bot. Pretend success, send nothing.
  if (honeypot.trim()) {
    return json(200, { ok: true });
  }

  if (!Object.prototype.hasOwnProperty.call(FORM_SUBJECTS, formId)) {
    return json(400, { ok: false, error: "unknown_form" });
  }

  const entries = Object.entries(fields).slice(0, MAX_FIELDS);
  const clean: [string, string][] = [];
  for (const [key, value] of entries) {
    const text = Array.isArray(value)
      ? value.map((v) => String(v)).join(", ")
      : value === true
        ? "Yes"
        : value === false
          ? "No"
          : String(value ?? "");
    if (text.length > MAX_FIELD_LENGTH) {
      return json(413, { ok: false, error: "field_too_large" });
    }
    clean.push([key, text]);
  }

  const emailEntry = clean.find(([key]) => key.toLowerCase() === "email");
  const submitterEmail = emailEntry ? emailEntry[1].trim() : "";
  if (submitterEmail && !EMAIL_RE.test(submitterEmail)) {
    return json(400, { ok: false, error: "invalid_email" });
  }

  let attachment: { filename: string; content: string } | null = null;
  if (file) {
    if (formId !== "careers") {
      return json(400, { ok: false, error: "file_not_allowed" });
    }
    if (file.size > MAX_FILE_BYTES) {
      return json(413, { ok: false, error: "file_too_large" });
    }
    const filename = file.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120);
    const lower = filename.toLowerCase();
    if (!ALLOWED_FILE_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
      return json(400, { ok: false, error: "file_type_not_allowed" });
    }
    attachment = { filename, content: toBase64(await file.arrayBuffer()) };
  }

  if (!env.RESEND_API_KEY) {
    return json(503, { ok: false, error: "not_configured" });
  }

  const subject = FORM_SUBJECTS[formId];
  const lines = clean.map(([key, value]) => `${fieldLabel(key)}: ${value}`);
  if (attachment) lines.push(`Attachment: ${attachment.filename}`);
  const text = `${subject}\n\n${lines.join("\n")}\n`;
  const html =
    `<h2>${escapeHtml(subject)}</h2><table cellpadding="6" cellspacing="0">` +
    clean
      .map(
        ([key, value]) =>
          `<tr><td><strong>${escapeHtml(fieldLabel(key))}</strong></td>` +
          `<td>${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`,
      )
      .join("") +
    (attachment
      ? `<tr><td><strong>Attachment</strong></td><td>${escapeHtml(attachment.filename)}</td></tr>`
      : "") +
    `</table>`;

  const payload: Record<string, unknown> = {
    from: env.FORM_FROM_EMAIL || "Dazzle Commerce Website <onboarding@resend.dev>",
    to: (env.FORM_TO_EMAIL || "hello@dazzlecommerce.com,anjamjaved1@yahoo.com")
      .split(",")
      .map((address) => address.trim())
      .filter(Boolean),
    subject,
    text,
    html,
  };
  if (submitterEmail) payload.reply_to = submitterEmail;
  if (attachment) payload.attachments = [attachment];

  let resendResponse: Response;
  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.RESEND_API_KEY}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    return json(502, { ok: false, error: "email_failed" });
  }

  if (!resendResponse.ok) {
    return json(502, { ok: false, error: "email_failed" });
  }

  // Mirror into the "Website Lead Intelligence" Google Sheet,
  // "Dazzle Commerce" tab (fire-and-forget: a sheet problem must
  // never fail a submission that already reached the inboxes).
  if (env.APPS_SCRIPT_URL) {
    const pick = (...keys: string[]): string => {
      for (const k of keys) {
        const hit = clean.find(([key]) => key.toLowerCase() === k);
        if (hit && hit[1].trim()) return hit[1].trim();
      }
      return "";
    };
    const fullName =
      pick("name", "fullname", "full_name") ||
      [pick("firstname", "first_name"), pick("lastname", "last_name")]
        .filter(Boolean)
        .join(" ");
    context.waitUntil(
      fetch(env.APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          submitted_at: new Date().toISOString(),
          name: fullName,
          email: submitterEmail,
          phone: pick("phone", "whatsapp", "mobile"),
          url: pick("website", "storeurl", "store_url", "url"),
          business: lines.join("\n"),
          managed: "",
          services: formId,
          page: request.headers.get("referer") || "",
          source: "dazzlecommerce-" + formId,
          website_tab: "Dazzle Commerce",
        }),
      }).catch(() => {}),
    );
  }

  return json(200, { ok: true });
}
