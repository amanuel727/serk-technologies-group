import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendLeadNotification } from '@/lib/email';

const MAX_LENGTH = { fullName: 200, email: 254, phone: 50, organization: 200, industry: 200, interest: 200, inquiryType: 100, message: 5000 };

type Field = keyof typeof MAX_LENGTH;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
    if (!body || typeof body !== 'object') throw new Error('not an object');
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const field = (name: Field) => (typeof body[name] === 'string' ? (body[name] as string).trim() : '');
  const tooLong = (Object.keys(MAX_LENGTH) as Field[]).find((name) => field(name).length > MAX_LENGTH[name]);
  const fullName = field('fullName');
  const email = field('email');
  const message = field('message');

  if (!fullName || !email || !message) {
    return NextResponse.json({ error: 'Name, email, and message are required fields.' }, { status: 400 });
  }
  if (!/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }
  if (tooLong) {
    return NextResponse.json({ error: 'Your message is too long. Please shorten it and try again.' }, { status: 400 });
  }

  const lead = {
    fullName,
    email,
    phone: field('phone') || null,
    organization: field('organization') || null,
    industry: field('industry') || null,
    service: field('interest') || 'General Enterprise Inquiry',
    sourcePage: field('inquiryType') || 'Website Contact / Demo Form',
    message,
  };

  let leadId: string | null = null;
  if (process.env.DATABASE_URL) {
    try {
      leadId = (await prisma.lead.create({ data: lead })).id;
    } catch (err) {
      console.error('Contact lead could not be saved:', err);
    }
  }

  const emailed = (await sendLeadNotification(lead)).success;

  // Only confirm when the message was really saved or emailed.
  if (!leadId && !emailed) {
    return NextResponse.json({ error: 'Your message could not be delivered.' }, { status: 503 });
  }

  return NextResponse.json(
    { success: true, message: 'Your inquiry has been received. Our team will contact you shortly.', leadId },
    { status: 201 }
  );
}
