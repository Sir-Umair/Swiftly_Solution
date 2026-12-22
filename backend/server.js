import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 5000);
const DEFAULT_RECIPIENT = 'umairsahib242@gmail.com';
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 8;
const ipHits = new Map();

// CORS configuration — allow configured origins plus localhost & private LAN dev IPs
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const LOCAL_OR_LAN_ORIGIN =
  /^https?:\/\/(localhost|127\.0\.0\.1|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})(:\d+)?$/i;

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / server proxy / curl requests with no Origin header
      if (
        !origin ||
        allowedOrigins.includes('*') ||
        allowedOrigins.includes(origin) ||
        LOCAL_OR_LAN_ORIGIN.test(origin)
      ) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  })
);

app.use(express.json({ limit: '100kb' }));

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) return fwd.split(',')[0].trim();
  return req.ip || req.socket?.remoteAddress || 'local';
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now - entry.start > RATE_LIMIT_WINDOW_MS) {
    ipHits.set(ip, { start: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

function isSmtpConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      !process.env.SMTP_PASS.includes('your-16-char')
  );
}

function buildMailtoUrl({ recipient, name, email, website, selection, details, source }) {
  const subject = `[Swiftify Solutions] ${
    source === 'pricing' ? 'Proposal Request' : 'New Inquiry'
  }: ${selection} — ${name}`;
  const bodyLines = [
    `Name: ${name}`,
    `Business Email: ${email}`,
    `Website: ${website}`,
    `${source === 'pricing' ? 'Plan / Service' : 'Service Required'}: ${selection}`,
    `Source Page: ${source === 'pricing' ? 'Pricing Page (/pricing)' : 'Home Page (/)'}`,
    '',
    'Project / Campaign Details:',
    details,
  ];
  return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

function persistInquiryFallback(record) {
  try {
    const dir = path.join(__dirname, 'data');
    fs.mkdirSync(dir, { recursive: true });
    const filePath = path.join(dir, 'inquiries.json');
    let existing = [];
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      existing = JSON.parse(raw || '[]');
      if (!Array.isArray(existing)) existing = [];
    }
    existing.unshift(record);
    fs.writeFileSync(filePath, JSON.stringify(existing.slice(0, 200), null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('[Swiftify Backend] Could not save fallback log:', err);
    return false;
  }
}

function validatePayload(body = {}) {
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const website = String(body.website || '').trim();
  const selection = String(body.service || body.plan || '').trim();
  const details = String(body.details || '').trim();
  const source = body.source === 'pricing' ? 'pricing' : 'home';
  const honeypot = String(body.company_hp || '').trim();

  const errors = {};
  if (!name || name.length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid business email address.';
  }
  if (!/^https?:\/\/.+\..+/.test(website)) {
    errors.website = 'Please enter a valid website URL (including https://).';
  }
  if (!selection) {
    errors.service =
      source === 'pricing' ? 'Please select a plan or service.' : 'Please select a service.';
  }
  if (details.length < 10) {
    errors.details = 'Please provide brief project details (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    honeypot,
    data: { name, email, website, selection, details, source },
  };
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'Swiftify Solutions Backend API',
    recipient: process.env.CONTACT_RECIPIENT_EMAIL || DEFAULT_RECIPIENT,
    smtpConfigured: isSmtpConfigured(),
  });
});

app.get('/api/contact', (_req, res) => {
  res.json({
    ok: true,
    service: 'Swiftify Solutions Inquiry API',
    recipient: process.env.CONTACT_RECIPIENT_EMAIL || DEFAULT_RECIPIENT,
    smtpConfigured: isSmtpConfigured(),
  });
});

// Submit inquiry
app.post('/api/contact', async (req, res) => {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return res.status(429).json({
        ok: false,
        message: 'Too many requests submitted recently. Please wait a few minutes and try again.',
      });
    }

    const { isValid, errors, honeypot, data } = validatePayload(req.body);

    // Silently accept spam bots caught by honeypot
    if (honeypot) {
      return res.json({
        ok: true,
        deliveryStatus: 'sent',
        message: 'Inquiry received.',
      });
    }

    if (!isValid) {
      return res.status(400).json({
        ok: false,
        message: 'Please correct the highlighted fields and try again.',
        errors,
      });
    }

    const recipient = process.env.CONTACT_RECIPIENT_EMAIL || DEFAULT_RECIPIENT;
    const submittedAt = new Date().toISOString();
    const inquiryId = `SWF-${Date.now().toString(36).toUpperCase()}`;
    const mailtoUrl = buildMailtoUrl({ recipient, ...data });

    const htmlEmail = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #E5EAF1; border-radius: 12px; overflow: hidden; background: #FFFFFF;">
        <div style="background: #142D4E; color: #FFFFFF; padding: 24px 28px;">
          <p style="margin: 0 0 6px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #70B9E8; font-weight: 600;">Swiftify Solutions • New Website Query</p>
          <h1 style="margin: 0; font-size: 22px; font-weight: 700;">${escapeHtml(
            data.source === 'pricing' ? 'Proposal Request' : 'Quote Request'
          )} (${escapeHtml(inquiryId)})</h1>
        </div>
        <div style="padding: 24px 28px; color: #142D4E;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #E5EAF1; font-size: 13px; color: #69788B; width: 36%;">Name</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #E5EAF1; font-size: 15px; font-weight: 600;">${escapeHtml(data.name)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #E5EAF1; font-size: 13px; color: #69788B;">Business Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #E5EAF1; font-size: 15px;"><a href="mailto:${escapeHtml(data.email)}" style="color: #2864A8;">${escapeHtml(data.email)}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #E5EAF1; font-size: 13px; color: #69788B;">Website</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #E5EAF1; font-size: 15px;"><a href="${escapeHtml(data.website)}" style="color: #2864A8;">${escapeHtml(data.website)}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #E5EAF1; font-size: 13px; color: #69788B;">${data.source === 'pricing' ? 'Plan / Service' : 'Service Required'}</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #E5EAF1; font-size: 15px; font-weight: 600; color: #2864A8;">${escapeHtml(data.selection)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #E5EAF1; font-size: 13px; color: #69788B;">Source Page</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #E5EAF1; font-size: 14px;">${data.source === 'pricing' ? 'Pricing Page (/pricing)' : 'Landing Page (/)'}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-size: 13px; color: #69788B;">Submitted At</td>
              <td style="padding: 10px 0; font-size: 14px;">${escapeHtml(submittedAt)}</td>
            </tr>
          </table>
          <div style="background: #F4F7FB; border: 1px solid #E5EAF1; border-radius: 8px; padding: 16px;">
            <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #516072; font-weight: 600;">Project Details</p>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(data.details)}</p>
          </div>
        </div>
        <div style="padding: 16px 28px; background: #F4F7FB; border-top: 1px solid #E5EAF1; font-size: 12px; color: #69788B;">
          Reply directly to this email to respond to ${escapeHtml(data.name)} (${escapeHtml(data.email)}).
        </div>
      </div>
    `;

    const textEmail = [
      `Swiftify Solutions — New ${
        data.source === 'pricing' ? 'Proposal Request' : 'Quote Request'
      } (${inquiryId})`,
      '',
      `Name: ${data.name}`,
      `Business Email: ${data.email}`,
      `Website: ${data.website}`,
      `${data.source === 'pricing' ? 'Plan / Service' : 'Service Required'}: ${data.selection}`,
      `Source Page: ${data.source === 'pricing' ? '/pricing' : '/'}`,
      `Submitted At: ${submittedAt}`,
      '',
      'Project Details:',
      data.details,
    ].join('\n');

    if (isSmtpConfigured()) {
      const port = Number(process.env.SMTP_PORT || 465);
      const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465;

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || `"Swiftify Solutions" <${process.env.SMTP_USER}>`,
        to: recipient,
        replyTo: `${data.name} <${data.email}>`,
        subject: `[Swiftify Solutions] ${
          data.source === 'pricing' ? 'Proposal Request' : 'Quote Request'
        } — ${data.selection} (${data.name})`,
        text: textEmail,
        html: htmlEmail,
      });

      return res.json({
        ok: true,
        inquiryId,
        recipient,
        deliveryStatus: 'sent',
        message: `Your inquiry has been emailed directly to ${recipient}. Our team will reply within one business day.`,
      });
    }

    // Fallback when SMTP credentials are not configured yet
    const saved = persistInquiryFallback({
      inquiryId,
      recipient,
      submittedAt,
      ...data,
    });

    console.info('[Swiftify Backend] SMTP not configured. Saved inquiry locally:', {
      inquiryId,
      recipient,
      name: data.name,
      email: data.email,
      selection: data.selection,
      saved,
    });

    return res.json({
      ok: true,
      inquiryId,
      recipient,
      savedLocally: saved,
      deliveryStatus: 'queued_pending_smtp',
      mailtoUrl,
      message: `Your inquiry (${inquiryId}) has been recorded for ${recipient}. Configure SMTP credentials in backend/.env for automatic server-side delivery, or click below to send it directly from your email app.`,
    });
  } catch (err) {
    console.error('[Swiftify Backend] Server error:', err);
    return res.status(500).json({
      ok: false,
      message:
        'We could not deliver your message right now. Please try again or email umairsahib242@gmail.com directly.',
    });
  }
});

// JSON/CORS error handler
app.use((err, _req, res, _next) => {
  if (err && err.message && err.message.includes('CORS')) {
    return res.status(403).json({ ok: false, message: err.message });
  }
  return res.status(400).json({ ok: false, message: 'Invalid request.' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Swiftify Solutions backend running on http://localhost:${PORT} (listening on all interfaces)`);
  console.log(`Recipient email: ${process.env.CONTACT_RECIPIENT_EMAIL || DEFAULT_RECIPIENT}`);
  console.log(`SMTP configured: ${isSmtpConfigured()}`);
});
