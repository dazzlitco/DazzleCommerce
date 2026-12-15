# Forms setup — Resend + Cloudflare Pages Function

All 8 website forms (contact, careers application with CV upload,
request-a-proposal, book-a-strategy-call, eCommerce audit, blog newsletter,
register modal, footer newsletter) POST to `/api/forms`
(`functions/api/forms.ts`), which emails each submission via
[Resend](https://resend.com) to **both** inboxes:
`hello@dazzlecommerce.com` and `anjamjaved1@yahoo.com`.
Until the API key below is set, the function returns `503 not_configured`
and forms show an honest error asking visitors to email
hello@dazzlecommerce.com — no fake success.

## What Alif needs to do (one time, ~10 minutes)

1. **Create a Resend account** at https://resend.com (free plan:
   3,000 emails/month, 100/day, attachments up to 40MB — covers the CV
   upload).
2. **Verify the domain**: Resend dashboard → Domains → Add domain →
   `dazzlecommerce.com`. Resend shows DNS records (SPF/DKIM, usually a
   few TXT/CNAME records). Add them wherever DNS is managed (Cloudflare
   DNS if the domain is already there, otherwise the current DNS host —
   adding these records does not move the website or email). Wait for
   Resend to show the domain as **Verified**.
3. **Create an API key**: Resend dashboard → API Keys → Create
   (sending access is enough). Copy it — it is shown once.
4. **Set Cloudflare Pages environment variables**:
   Cloudflare dashboard → Workers & Pages → the `dazzlecommerce` Pages
   project → Settings → Environment variables (Production):
   - `RESEND_API_KEY` — the key from step 3 (mark as secret/encrypted).
   - `FORM_TO_EMAIL` — `hello@dazzlecommerce.com,anjamjaved1@yahoo.com`
     (comma-separated; this is also the built-in default, so it can be
     left unset, but setting it makes the recipients explicit).
   - `FORM_FROM_EMAIL` — after the domain is verified:
     `Dazzle Commerce Website <forms@dazzlecommerce.com>`.
     Until then the default sender is
     `Dazzle Commerce Website <onboarding@resend.dev>`, which Resend
     only delivers to the Resend account owner's own email address —
     so verify the domain before relying on it.
5. **Redeploy**: push any commit, or Cloudflare dashboard → the Pages
   project → Deployments → Retry deployment, so the new env vars and
   the `/api/forms` function go live.
6. **Test on the preview**: open https://dazzlecommerce.pages.dev/contact/
   and send a real test submission. It should arrive in **both** inboxes
   within a minute, with Reply-To set to the address you entered.
   Also test the careers form with a small PDF CV attached.
   Only swap the domain DNS after both tests land.

## Notes

- Subjects identify the form, e.g. "New contact form submission —
  Dazzle Commerce", "New careers application — Dazzle Commerce"
  (CV attached, PDF/DOC/DOCX, max 5MB enforced server-side).
- Spam honeypot field on every form; filled = silently dropped.
- Analytics: Google tag `GT-KTPLL7DG` (same as live WordPress) is in
  `app/layout.tsx`, gated to `dazzlecommerce.com` / `www` only, so
  preview and localhost traffic never reach analytics.
- Never commit the Resend API key to the repo — Cloudflare env var only.
