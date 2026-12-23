import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';

export const DEFAULT_RECIPIENT = 'umairsahib242@gmail.com';
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 8;

const ipHits = new Map();
const inMemoryInquiries = [];

export function getRecipient() {
  return process.env.CONTACT_RECIPIENT_EMAIL || DEFAULT_RECIPIENT;
}

export function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getClientIp(request) {
  const fwd = request.headers.get('x-forwarded-for');
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'local';
}

export function isRateLimited(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now - entry.start > RATE_LIMIT_WINDOW_MS) {
    ipHits.set(ip, { start: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

export function isSmtpConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      !process.env.SMTP_PASS.includes('your-16-char')
  );
}

export function buildMailtoUrl({ recipient, name, email, website, selection, details, source }) {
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

export function persistInquiryFallback(record) {
  inMemoryInquiries.unshift(record);
  if (inMemoryInquiries.length > 200) {
    inMemoryInquiries.length = 200;
  }
  if (process.env.VERCEL) {
    return true;
  }
  try {
    const dir = path.join(process.cwd(), 'data');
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
    console.warn('[Swiftify API] Could not persist fallback inquiry file; kept in memory:', err?.message || err);
    return true;
  }
}

export function validatePayload(body = {}) {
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

export async function sendInquiryEmail({ inquiryId, recipient, submittedAt, data }) {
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
}
