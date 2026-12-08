import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { buildCustomAiRoadmap } from '@/data/curriculum';
import { isLlmConfigured, requestLlmChat } from '@/lib/llm';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { topic?: string };
    const topic = body.topic?.trim();
    if (!topic || topic.length < 2) {
      return NextResponse.json({ error: 'Please enter a skill or topic name.' }, { status: 400 });
    }

    const roadmap = buildCustomAiRoadmap(topic);
    const hasLlm = isLlmConfigured();

    if (hasLlm) {
      const llmResult = await requestLlmChat({
        systemPrompt:
          'Return a concise 1-sentence learning objective for the requested topic. Never invent exam dates or company salaries.',
        userPrompt: `Topic: ${topic}`,
        maxTokens: 900,
        timeoutMs: 8000,
      });
      if (llmResult.content) {
        roadmap.summary = llmResult.content;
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
