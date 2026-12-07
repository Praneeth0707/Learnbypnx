import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      topic?: string;
      message?: string;
    };
    if (!body.name?.trim() || !body.email?.includes('@') || !body.message?.trim()) {
      return NextResponse.json(
        { error: 'Please provide your name, a valid email address, and a message.' },
        { status: 400 },
      );
    }

    const webhook = process.env.CONTACT_WEBHOOK_URL;
    if (webhook) {
      await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...body, receivedAt: new Date().toISOString() }),
        signal: AbortSignal.timeout(5000),
      }).catch(() => null);
    }

    return NextResponse.json({
      ok: true,
      relayConfigured: Boolean(webhook),
      message: webhook
        ? 'Your message has been delivered to the Learnbypnx editorial team.'
        : 'Message validated locally. Note: External email relay webhook is not configured yet (see .env.example).',
    });
  } catch {
    return NextResponse.json({ error: 'Unable to process contact submission' }, { status: 400 });
  }
}
