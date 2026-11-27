import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { type, path = '/', target, referrer } = body;

    if (!type) {
      return NextResponse.json({ error: 'Event type is required' }, { status: 400 });
    }

    // GDPR-compliant IP anonymization: Hash(IP + daily salt)
    // Never stores raw IP address
    const forwardedFor = req.headers.get('x-forwarded-for') || '';
    const rawIp = forwardedFor.split(',')[0].trim() || '127.0.0.1';
    const today = new Date().toISOString().slice(0, 10);
    const ipHash = crypto
      .createHash('sha256')
      .update(`${rawIp}-${today}-leticia-salt`)
      .digest('hex')
      .slice(0, 16);

    const event = await prisma.analyticsEvent.create({
      data: {
        type: String(type).slice(0, 50),
        path: String(path).slice(0, 100),
        target: target ? String(target).slice(0, 120) : null,
        referrer: referrer ? String(referrer).slice(0, 120) : null,
        ipHash
      }
    });

    return NextResponse.json({ success: true, id: event.id });
  } catch (error) {
    console.error('Error logging analytics event:', error);
    return NextResponse.json({ error: 'Failed to record event' }, { status: 500 });
  }
}
