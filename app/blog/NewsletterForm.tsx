"use client";

import { useState } from "react";

// Blog index newsletter form (live Elementor form "Newsletter"): email field
// with screen-reader label "Email address", placeholder you@yourbrand.com,
// Subscribe button. Works client-side with the standing invented
// validation/success copy pattern (same as the footer Margin Memo form).
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage({ ok: false, text: "Please enter a valid email address." });
      return;
    }
    try {
      const existing = JSON.parse(
        localStorage.getItem("dazzle-newsletter") || "[]"
      );
      existing.push({ email: email.trim(), at: new Date().toISOString() });
      localStorage.setItem("dazzle-newsletter", JSON.stringify(existing));
    } catch {
      // storage unavailable — still confirm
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
          <button type="submit">Subscribe</button>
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
