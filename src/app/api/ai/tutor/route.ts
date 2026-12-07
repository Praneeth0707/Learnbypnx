import { NextRequest, NextResponse } from 'next/server';
import { ALL_SKILL_ROADMAPS, getLessonData } from '@/data/curriculum';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { question?: string; skillSlug?: string };
    const question = body.question?.trim();
    if (!question) {
      return NextResponse.json({ error: 'Question is required' }, { status: 400 });
    }

    const skillSlug = body.skillSlug || 'python-foundations';
    const roadmap =
      ALL_SKILL_ROADMAPS.find((s) => s.slug === skillSlug) ?? ALL_SKILL_ROADMAPS[0];
    const firstLesson = getLessonData(roadmap.slug, roadmap.levels[0].lessons[0].slug);

    const verifiedFacts = [
      `Skill Track: ${roadmap.title} (${roadmap.totalLessons} structured lessons across Levels 0–9).`,
      firstLesson
        ? `Human-reviewed anchor (${firstLesson.title}): ${firstLesson.modes.simple_intuition}`
        : roadmap.summary,
      'Factual Integrity Policy: Learnbypnx never fabricates exam dates, cutoffs, or salary bands.',
    ];

    const hasLlm = Boolean(process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY);
    let generatedGuidance = '';

    if (process.env.OPENAI_API_KEY) {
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
                  'You are the Learnbypnx Grounded Tutor. Answer concisely using first principles. Never invent company salaries, exam dates, or cutoffs.',
              },
              { role: 'user', content: `Skill context: ${roadmap.title}\nQuestion: ${question}` },
            ],
            max_tokens: 300,
          }),
          signal: AbortSignal.timeout(8000),
        });
        if (res.ok) {
          const data = await res.json();
          generatedGuidance = data.choices?.[0]?.message?.content?.trim() || '';
        }
      } catch {
        generatedGuidance = '';
      }
    }

    if (!generatedGuidance) {
      generatedGuidance = `Guided walkthrough for "${question}" in ${roadmap.title}: Start from the core invariant (${firstLesson?.modes.step_by_step ?? 'define inputs, apply rule, check boundary cases'}), test a minimal example by hand, and verify edge cases in the Playground or Practice Arena.`;
    }

    return NextResponse.json({
      verifiedFacts,
      generatedGuidance,
      aiLabel: 'AI-generated, not yet human-reviewed',
      llmConfigured: hasLlm,
    });
  } catch {
    return NextResponse.json({ error: 'Invalid tutor request' }, { status: 400 });
  }
}
