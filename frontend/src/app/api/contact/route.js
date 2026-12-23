import { NextResponse } from 'next/server';
import {
  buildMailtoUrl,
  getClientIp,
  getRecipient,
  isRateLimited,
  isSmtpConfigured,
  persistInquiryFallback,
  sendInquiryEmail,
  validatePayload,
} from '@/lib/contactService';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: 'Swiftify Solutions Inquiry API',
    recipient: getRecipient(),
    smtpConfigured: isSmtpConfigured(),
  });
}

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Too many requests submitted recently. Please wait a few minutes and try again.',
        },
        { status: 429 }
      );
    }

    let body = {};
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, message: 'Invalid JSON request body.' },
        { status: 400 }
      );
    }

    const { isValid, errors, honeypot, data } = validatePayload(body);

    // Silently accept spam bots caught by honeypot
    if (honeypot) {
      return NextResponse.json({
        ok: true,
        deliveryStatus: 'sent',
        message: 'Inquiry received.',
      });
    }

    if (!isValid) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Please correct the highlighted fields and try again.',
          errors,
        },
        { status: 400 }
      );
    }

    const recipient = getRecipient();
    const submittedAt = new Date().toISOString();
    const inquiryId = `SWF-${Date.now().toString(36).toUpperCase()}`;
    const mailtoUrl = buildMailtoUrl({ recipient, ...data });

    if (isSmtpConfigured()) {
      await sendInquiryEmail({ inquiryId, recipient, submittedAt, data });
      return NextResponse.json({
        ok: true,
        inquiryId,
        recipient,
        deliveryStatus: 'sent',
        message: `Your inquiry has been emailed directly to ${recipient}. Our team will reply within one business day.`,
      });
    }

    const saved = persistInquiryFallback({
      inquiryId,
      recipient,
      submittedAt,
      ...data,
    });

    console.info('[Swiftify API] SMTP not configured. Saved inquiry locally:', {
      inquiryId,
      recipient,
      name: data.name,
      email: data.email,
      selection: data.selection,
      saved,
    });

    return NextResponse.json({
      ok: true,
      inquiryId,
      recipient,
      savedLocally: saved,
      deliveryStatus: 'queued_pending_smtp',
      mailtoUrl,
      message: `Your inquiry (${inquiryId}) has been recorded for ${recipient}. Configure SMTP credentials for automatic server-side delivery, or click below to send it directly from your email app.`,
    });
  } catch (err) {
    console.error('[Swiftify API] Server error:', err);
    return NextResponse.json(
      {
        ok: false,
        message:
          'We could not deliver your message right now. Please try again or email umairsahib242@gmail.com directly.',
      },
      { status: 500 }
    );
  }
}
