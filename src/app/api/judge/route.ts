import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const judgeUrl = process.env.CODE_JUDGE_URL;
  if (!judgeUrl) {
    return NextResponse.json(
      {
        error:
          'Code judge service not configured — see setup instructions in .env.example and services/code-judge/README.md.',
      },
      { status: 503 },
    );
  }

  try {
    const body = await req.json();
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (process.env.CODE_JUDGE_API_KEY) {
      headers['x-judge-key'] = process.env.CODE_JUDGE_API_KEY;
    }

    const upstream = await fetch(`${judgeUrl.replace(/\/$/, '')}/evaluate`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });

    const data = await upstream.json();
    return NextResponse.json(data, { status: upstream.status });
  } catch {
    return NextResponse.json(
      {
        error:
          'Code judge microservice is not reachable at CODE_JUDGE_URL. Start services/code-judge/main.py or use the JavaScript/SQL in-browser sandboxes.',
      },
      { status: 503 },
    );
  }
}
