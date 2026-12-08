import { NextRequest, NextResponse } from 'next/server';
import { ALL_SKILL_ROADMAPS, getLessonData } from '@/data/curriculum';
import { TEXTBOOK_CHAPTERS } from '@/data/chapters';
import { isLlmConfigured, requestLlmChat } from '@/lib/llm';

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
    const authored = TEXTBOOK_CHAPTERS.find((c) => c.skillSlug === roadmap.slug);
    const anchorLesson =
      authored ?? getLessonData(roadmap.slug, roadmap.levels[0].lessons[0].slug);

    const verifiedFacts = [
      `Skill Track: ${roadmap.title} (${roadmap.totalLessons} structured chapters across Levels 0–9).`,
      anchorLesson
        ? `Grounded curriculum anchor (${anchorLesson.title}): ${anchorLesson.sections[0]?.content ?? anchorLesson.summary}`
        : roadmap.summary,
      'Factual Integrity Policy: LEARN BY PNX never fabricates exam dates, cutoffs, or salary bands.',
    ];

    const hasLlm = isLlmConfigured();
    const llmResult = await requestLlmChat({
      systemPrompt:
        'You are the LEARN BY PNX Grounded Tutor. Answer clearly and practically from first principles with step-by-step reasoning and one concrete example. Never invent company salaries, exam dates, or cutoffs.',
      userPrompt: `Skill context: ${roadmap.title}\nQuestion: ${question}`,
      maxTokens: 1200,
      timeoutMs: 12000,
    });
    let generatedGuidance = llmResult.content || '';

    if (!generatedGuidance) {
      generatedGuidance = `Guided walkthrough for "${question}" in ${roadmap.title}: Start from the core foundation (${anchorLesson?.sections[1]?.content ?? 'define inputs, check preconditions, trace one small example step by step'}), then test boundary cases in the Playground or Practice Arena.`;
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
