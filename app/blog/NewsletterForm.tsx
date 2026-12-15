"use client";

import { useState } from "react";
import { Honeypot, submitForm, FORM_ERROR_MESSAGE } from "@/components/submitForm";

// Blog index newsletter form (live Elementor form "Newsletter"): email field
// with screen-reader label "Email address", placeholder you@yourbrand.com,
// Subscribe button. Works client-side with the standing invented
// validation/success copy pattern (same as the footer Margin Memo form).
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(
    null
  );
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage({ ok: false, text: "Please enter a valid email address." });
      return;
    }
    setSubmitting(true);
    try {
      await submitForm("blog-newsletter", { email: email.trim() }, honeypot);
    } catch {
      setMessage({ ok: false, text: FORM_ERROR_MESSAGE });
      return;
    } finally {
      setSubmitting(false);
    }
    setMessage({
      ok: true,
      text: `Thanks — ${email.trim()} is subscribed to The Margin Memo.`,
    });
    setEmail("");
  }

  return (
    <>
      <form
        className="blogx-news-form"
        onSubmit={subscribe}
        noValidate
        aria-label="Newsletter"
      >
        <div className="blogx-news-field">
          <label htmlFor="blogx-newsletter-email" className="screen-reader-text">
            Email address
          </label>
          <input
            id="blogx-newsletter-email"
            type="email"
            name="email"
            placeholder="you@yourbrand.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="blogx-news-submit">
          <Honeypot value={honeypot} onChange={setHoneypot} />
          <button type="submit" disabled={submitting}>Subscribe</button>
        </div>
      </form>
      {message ? (
        <p
          className={`blogx-news-message${message.ok ? " is-ok" : " is-error"}`}
          role="status"
        >
          {message.text}
        </p>
      ) : null}
    </>
  );
}
