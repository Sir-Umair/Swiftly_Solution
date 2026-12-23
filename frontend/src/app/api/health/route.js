import { NextResponse } from 'next/server';
import { getRecipient, isSmtpConfigured } from '@/lib/contactService';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: 'Swiftify Solutions API',
    recipient: getRecipient(),
    smtpConfigured: isSmtpConfigured(),
  });
}
