# Swiftify Solutions

Full-stack project cleanly separated into two folders:

```
frontend/   # Next.js (App Router, JavaScript) responsive agency UI
backend/    # Express.js (JavaScript) email & inquiry API server
```

- **Official LinkedIn:** `https://www.linkedin.com/company/swiftifysolutions`
- **Inquiry Recipient Email:** `umairsahib242@gmail.com`

## 1. Run the Backend (`backend/`)

```bash
cd backend
npm install
# Copy .env.example to .env and add your Gmail App Password to enable live email sending
npm run dev
```

Runs on `http://localhost:5000`.
- `GET /api/health` — service status & SMTP readiness
- `GET /api/contact` — inquiry API info
- `POST /api/contact` — validates input, applies rate limit & honeypot checks, and emails **`umairsahib242@gmail.com`** via **Nodemailer** (falls back to saving to `backend/data/inquiries.json` + returning a `mailto:` link until SMTP is configured).

## 2. Run the Frontend (`frontend/`)

```bash
cd frontend
npm install
# Optional: copy .env.example to .env.local if backend runs on a different URL
npm run dev
```

Runs on `http://localhost:3000` (includes `/` and `/pricing`).

## Enable Live Email Delivery to `umairsahib242@gmail.com`

1. Enable **2-Step Verification** on the Google account.
2. Create a Gmail **App Password** (Google Account → Security → App passwords).
3. Copy `backend/.env.example` to `backend/.env` and set `SMTP_USER` and `SMTP_PASS`.
4. Restart `backend` (`npm run dev`).
