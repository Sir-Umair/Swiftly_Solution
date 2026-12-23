# Swiftify Solutions

Full-stack Next.js (App Router) agency website with integrated API routes for inquiry submissions.

```
frontend/   # Next.js (App Router, JavaScript) UI + /api/health & /api/contact routes
backend/    # Legacy Express.js API reference
vercel.json # Root Vercel deployment configuration
```

- **Official LinkedIn:** `https://www.linkedin.com/company/swiftifysolutions`
- **Inquiry Recipient Email:** `umairsahib242@gmail.com`

## Local Development

```bash
npm install
npm run dev
```

Runs on `http://localhost:3000` (includes `/`, `/pricing`, `/api/health`, and `/api/contact`).

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel. Leave **Root Directory** at the repository root — `vercel.json` automatically installs workspace dependencies, runs `npm run build`, and serves `frontend/.next`.
   - *(Alternatively, you may set Root Directory to `frontend` and deploy as a standard Next.js app.)*
3. Add the following **Environment Variables** in Vercel (Project Settings → Environment Variables) to enable live SMTP email delivery:
   - `CONTACT_RECIPIENT_EMAIL` (optional, defaults to `umairsahib242@gmail.com`)
   - `SMTP_HOST` (e.g., `smtp.gmail.com`)
   - `SMTP_PORT` (`465`)
   - `SMTP_SECURE` (`true`)
   - `SMTP_USER` (your SMTP / Gmail address)
   - `SMTP_PASS` (your Gmail **App Password**)
   - `SMTP_FROM` (optional, defaults to `"Swiftify Solutions" <SMTP_USER>`)
   - `NEXT_PUBLIC_SITE_URL` (optional, your custom domain — defaults to your Vercel URL automatically)
4. Redeploy after adding environment variables.

## Brand Icons / Favicons

Matching brand favicons (`favicon.svg`, `favicon.ico`, and `apple-icon.png`) are included in `frontend/public/` and linked via `metadata.icons` in `frontend/src/app/layout.js` so browsers and mobile devices display the Swiftify Solutions icon automatically.

## Enable Live Email Delivery (Gmail)

1. Enable **2-Step Verification** on the Google account.
2. Create a Gmail **App Password** (Google Account → Security → App passwords).
3. Set `SMTP_HOST=smtp.gmail.com`, `SMTP_USER`, and `SMTP_PASS` in your environment (or Vercel Environment Variables).
