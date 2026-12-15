"use client";

// Shared form submission: posts to the Cloudflare Pages Function at
// /api/forms, which emails the submission via Resend (see
// functions/api/forms.ts and FORMS-SETUP.md).

export const FORM_ERROR_MESSAGE =
  "Something went wrong sending your message — please email hello@dazzlecommerce.com.";

export type FormFields = Record<
  string,
  string | string[] | boolean | number | undefined
>;

export async function submitForm(
  formId: string,
  fields: FormFields,
  honeypot: string,
  file?: File | null,
): Promise<void> {
  let response: Response;
  if (file) {
    const data = new FormData();
    data.set("form", formId);
    data.set("honeypot", honeypot);
    data.set("fields", JSON.stringify(fields));
    data.set("file", file);
    response = await fetch("/api/forms", { method: "POST", body: data });
  } else {
    response = await fetch("/api/forms", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ form: formId, honeypot, fields }),
    });
  }
  if (!response.ok) {
    throw new Error(FORM_ERROR_MESSAGE);
  }
  const result = (await response.json().catch(() => null)) as {
    ok?: boolean;
  } | null;
  if (!result?.ok) {
    throw new Error(FORM_ERROR_MESSAGE);
  }
}

// Spam honeypot: invisible to people, tempting to bots. The server
// silently drops any submission where this is filled. Absolutely
// positioned off-screen so it never affects layout.
export function Honeypot({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <input
      type="text"
      name="website_url_hp"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      style={{
        position: "absolute",
        left: "-9999px",
        width: "1px",
        height: "1px",
        opacity: 0,
      }}
    />
  );
}
