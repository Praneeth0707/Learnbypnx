import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { buildCustomAiRoadmap } from '@/data/curriculum';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { topic?: string };
    const topic = body.topic?.trim();
    if (!topic || topic.length < 2) {
      return NextResponse.json({ error: 'Please enter a skill or topic name.' }, { status: 400 });
    }

    const roadmap = buildCustomAiRoadmap(topic);
    const hasLlm = Boolean(process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY);

    if (hasLlm && process.env.OPENAI_API_KEY) {
      try {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          },
          body: JSON.stringify({
            model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
            messages: [
              {
                role: 'system',
                content:
                  'Return a concise 1-sentence learning objective for the requested topic. Never invent exam dates or company salaries.',
              },
              { role: 'user', content: `Topic: ${topic}` },
            ],
            max_tokens: 120,
          }),
          signal: AbortSignal.timeout(8000),
        });
        if (res.ok) {
          const data = await res.json();
          const summary = data.choices?.[0]?.message?.content?.trim();
          if (summary) roadmap.summary = summary;
        }
      } catch {
        // Fallback smoothly to deterministic template while keeping honest AI label
      }
    }

    // Persist dynamically generated custom skill to Supabase if service credentials exist
    let persistedToSupabase = false;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supabaseUrl && serviceKey) {
      try {
        const admin = createClient(supabaseUrl, serviceKey, {
          global: {
            fetch: (input, init) =>
              fetch(input, { ...init, signal: init?.signal ?? AbortSignal.timeout(1500) }),
          },
        });
        const persistTask = (async () => {
          const { data: domainRow } = await admin
            .from('domains')
            .select('id')
            .limit(1)
            .maybeSingle();

          if (domainRow?.id) {
            const { error } = await admin.from('skills').upsert(
              {
                domain_id: domainRow.id,
                slug: roadmap.slug,
                title: roadmap.title,
                summary: roadmap.summary,
                status: 'draft',
                ai_generated: true,
                human_reviewed_by: null,
              },
              { onConflict: 'slug' },
            );
            return !error;
          }
          return false;
        })();
        persistedToSupabase = await Promise.race([
          persistTask,
          new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 1500)),
        ]);
      } catch {
        persistedToSupabase = false;
      }
    }

    return NextResponse.json({
      roadmap,
      aiLabel: 'AI-generated, not yet human-reviewed',
      llmConfigured: hasLlm,
      persistedToSupabase,
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
