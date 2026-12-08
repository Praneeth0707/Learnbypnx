import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { extractJsonObject, isLlmConfigured, requestLlmChat } from '@/lib/llm';
import type { GeneratedCourse } from '@/lib/types';

interface LlmCoursePayload {
  description?: string;
  learningObjectives?: string[];
  prerequisites?: string[];
  estimatedSequence?: string[];
  estimatedHours?: number;
  modules?: GeneratedCourse['modules'];
  practiceQuestions?: GeneratedCourse['practiceQuestions'];
  projects?: GeneratedCourse['projects'];
}

function extractSubjectTitle(prompt: string): string {
  const cleaned = prompt
    .replace(/^(teach me|create a complete|prepare me for|build a course on|learn)\s+/i, '')
    .replace(/\s+(from zero to.*|from fundamentals.*|from beginner.*|with practical projects.*)$/i, '')
    .trim();
  const title = cleaned || prompt.trim() || 'Structured Mastery Course';
  return title.charAt(0).toUpperCase() + title.slice(1);
}

function buildStructuredCourse(
  prompt: string,
  attachmentName?: string,
  attachmentExcerpt?: string,
): GeneratedCourse {
  const subject = extractSubjectTitle(prompt);
  const slug =
    'ai-course-' +
    subject
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 48);

  const contextSuffix = attachmentName
    ? ` Tailored with your uploaded reference (${attachmentName}).`
    : '';

  const modules = [
    {
      id: 'mod-1',
      title: `Module 1: Foundations & Core Mental Models of ${subject}`,
      chapters: [
        {
          id: 'ch-1-1',
          title: `Chapter 1: Why ${subject} Exists & First Principles`,
          topics: [
            {
              id: 'top-1-1-1',
              title: `Core Concepts, Setup & Vocabulary in ${subject}`,
              subtopics: ['Problem motivation', 'Essential terminology', 'First working workflow'],
              lessonContent: `${subject} starts from a clear practical need: breaking complex decisions into repeatable, verifiable steps. Before touching advanced frameworks or shortcuts, anchor yourself in three foundational ideas: (1) what inputs enter your workflow, (2) what invariant rules must stay true at every transition, and (3) how you verify an output objectively without guessing.${attachmentExcerpt ? ` Based on your attached notes (${attachmentExcerpt.slice(0, 180)}...), prioritize building small test cases early.` : ''}\n\nWalk through a minimal example slowly from start to finish. Write down the initial state, execute one step at a time, and check edge boundaries (empty, zero, missing, or malformed inputs) before scaling up.`,
              example: `Minimal Example for ${subject}: Define one valid input case, one boundary case, and one invalid case. Verify that your workflow handles all three cleanly.`,
              exercisePrompt: `Explain the primary problem ${subject} solves in 3 clear sentences and list two edge cases a beginner might overlook.`,
              exerciseSolution: `1) State the core problem in plain language without jargon. 2) Name a normal input and expected output. 3) Identify boundary/empty input handling and invalid-state rejection.`,
            },
            {
              id: 'top-1-1-2',
              title: `Structured Mechanics & Step-by-Step Patterns`,
              subtopics: ['Core operations', 'Step-by-step trace', 'Common beginner traps'],
              lessonContent: `Once the core vocabulary of ${subject} is clear, practice combining individual building blocks cleanly. Rather than memorizing isolated commands or rules, group them into input validation, core transformation, and output verification. Most early mistakes arise when learners skip validating assumptions or mix incompatible units/types mid-way.`,
              example: `Step-by-Step Trace: Separate setup -> execution -> verification into three clean blocks so errors localize immediately.`,
              exercisePrompt: `Design a 4-step checklist to verify any ${subject} solution before submitting or deploying it.`,
              exerciseSolution: `Step 1: Verify inputs & preconditions. Step 2: Trace normal case. Step 3: Test zero/empty boundary. Step 4: Confirm units, types, and clean error reporting.`,
            },
          ],
        },
      ],
    },
    {
      id: 'mod-2',
      title: `Module 2: Practical Application, Problem-Solving & Debugging`,
      chapters: [
        {
          id: 'ch-2-1',
          title: `Chapter 2: Real-World Workflows & Edge-Case Mastery`,
          topics: [
            {
              id: 'top-2-1-1',
              title: `Applying ${subject} to Realistic Scenarios`,
              subtopics: ['Multi-step workflows', 'Comparing alternatives', 'Debugging systematically'],
              lessonContent: `Real-world problems rarely arrive as neat single-step textbook prompts. When applying ${subject} in production, industry teams weigh correctness, simplicity, maintainability, and failure recovery. Always start with the simplest readable approach that passes all boundary checks, measure where bottlenecks actually occur, and only then introduce optimization.`,
              example: `Diagnostic Pattern: Shrink a failing case to its smallest reproducible example, inspect intermediate values, and isolate the first broken assumption.`,
              exercisePrompt: `Compare a simple baseline approach in ${subject} against a scalable optimization—when should you prefer each?`,
              exerciseSolution: `Use the simple baseline when inputs are small or clarity/auditability dominates; adopt optimized patterns only after profiling or scaling requirements justify the added complexity.`,
            },
          ],
        },
      ],
    },
    {
      id: 'mod-3',
      title: `Module 3: Professional Mastery, Assessments & Capstone`,
      chapters: [
        {
          id: 'ch-3-1',
          title: `Chapter 3: Production Standards, Interviews & Portfolio Capstone`,
          topics: [
            {
              id: 'top-3-1-1',
              title: `Advanced Trade-Offs, Testing & Interview Framing`,
              subtopics: ['Performance & reliability', 'Automated checks', 'Explaining trade-offs clearly'],
              lessonContent: `True professional mastery of ${subject} means you can explain core principles clearly to a beginner, defend architectural trade-offs calmly in an interview or review, and build automated checks so regressions never slip through silently.`,
              example: `3-Beat Interview Answer: (1) One-sentence plain-English definition, (2) Concrete real example, (3) One trade-off or failure mode and how you guard against it.`,
              exercisePrompt: `Outline a complete end-to-end capstone project applying ${subject}, including 3 testable acceptance criteria.`,
              exerciseSolution: `Define clear scope, build a modular core with explicit input checks, write at least 3 normal + edge test cases, and document setup & trade-offs in a concise README.`,
            },
          ],
        },
      ],
    },
  ];

  return {
    id: `course-${Date.now()}`,
    slug,
    title: `${subject} — Complete Structured Course`,
    description: `Zero-to-professional curriculum built around "${prompt.trim()}".${contextSuffix}`,
    prompt: prompt.trim(),
    attachmentName,
    learningObjectives: [
      `Build solid foundational intuition and core vocabulary for ${subject} from absolute zero.`,
      `Apply ${subject} cleanly across multi-step real-world problems and edge cases.`,
      `Debug common pitfalls systematically and prepare for assessments, projects, and interviews.`,
    ],
    prerequisites: [
      'Curiosity and basic reading/analytical comfort—no prior advanced specialization assumed.',
    ],
    estimatedSequence: [
      'Week 1: Module 1 Foundations & Mental Models',
      'Week 2: Module 2 Practical Workflows & Practice Drills',
      'Week 3: Module 3 Capstone Project & Assessment Review',
    ],
    estimatedHours: 18,
    modules,
    practiceQuestions: [
      {
        id: 'gc-q1',
        prompt: `When starting a new problem in ${subject}, what should you verify FIRST before optimizing?`,
        options: [
          'Input preconditions, correctness on small cases, and boundary conditions',
          'Micro-optimizing syntax before testing correctness',
          'Skipping error handling on invalid inputs',
          'Copying unverified templates without reading them',
        ],
        correctAnswer: 'Input preconditions, correctness on small cases, and boundary conditions',
        explanation: 'Correctness and boundary validation must always precede optimization.',
      },
      {
        id: 'gc-q2',
        prompt: `What is the most reliable 3-step way to debug an unexpected failure in ${subject}?`,
        options: [
          'Shrink to smallest failing case, inspect intermediate state, verify assumptions',
          'Change random lines until it appears to stop failing',
          'Delete existing tests',
          'Ignore edge-case inputs',
        ],
        correctAnswer: 'Shrink to smallest failing case, inspect intermediate state, verify assumptions',
        explanation: 'Isolating minimal reproductions pinpoints the exact violated invariant.',
      },
    ],
    assessment: {
      title: `${subject} Mastery Checkpoint`,
      questionCount: 10,
      passingScorePct: 75,
    },
    projects: [
      {
        title: `${subject} Practical Portfolio Capstone`,
        objective: `Build and verify a complete real-world deliverable applying ${subject} end-to-end.`,
        deliverables: [
          'Clear problem statement & input validation rules',
          'Modular implementation with documented trade-offs',
          'Test checklist covering normal and boundary scenarios',
        ],
      },
    ],
    completedTopics: [],
    llmConfigured: false,
    aiLabel: 'AI-generated, not yet human-reviewed',
    createdAt: new Date().toISOString(),
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      prompt?: string;
      attachmentName?: string;
      attachmentExcerpt?: string;
    };
    const prompt = body.prompt?.trim();
    if (!prompt || prompt.length < 3) {
      return NextResponse.json(
        { error: 'Please describe what you want to learn (at least 3 characters).' },
        { status: 400 },
      );
    }

    const course = buildStructuredCourse(prompt, body.attachmentName, body.attachmentExcerpt);
    const llmConfigured = isLlmConfigured();

    if (llmConfigured) {
      const llmResult = await requestLlmChat({
        systemPrompt: [
          'You are the LEARN BY PNX Curriculum Architect.',
          'Generate an original, practical structured course as ONE valid JSON object with NO markdown commentary outside JSON.',
          'Schema:',
          '{"description":"string","learningObjectives":["string"],"prerequisites":["string"],"estimatedSequence":["string"],"estimatedHours":18,"modules":[{"id":"mod-1","title":"string","chapters":[{"id":"ch-1-1","title":"string","topics":[{"id":"top-1-1-1","title":"string","subtopics":["string"],"lessonContent":"detailed explanation","example":"worked example","exercisePrompt":"string","exerciseSolution":"string"}]}]}],"practiceQuestions":[{"id":"gc-q1","prompt":"string","options":["a","b","c","d"],"correctAnswer":"exact option","explanation":"string"}],"projects":[{"title":"string","objective":"string","deliverables":["string"]}]}',
          'Never invent company vacancies, salary figures, or official exam dates.',
        ].join(' '),
        userPrompt: `Learner request: ${prompt}${body.attachmentExcerpt ? `\nUploaded notes excerpt:\n${body.attachmentExcerpt.slice(0, 800)}` : ''}\nProvide 2-3 modules, clear beginner-to-advanced lessons, 3 MCQs, and 1 capstone project.`,
        maxTokens: 2800,
        timeoutMs: 14000,
      });

      const parsed = extractJsonObject<LlmCoursePayload>(llmResult.content);
      if (parsed) {
        if (typeof parsed.description === 'string' && parsed.description.trim()) {
          course.description = parsed.description.trim();
        }
        if (Array.isArray(parsed.learningObjectives) && parsed.learningObjectives.length > 0) {
          course.learningObjectives = parsed.learningObjectives.map(String);
        }
        if (Array.isArray(parsed.prerequisites) && parsed.prerequisites.length > 0) {
          course.prerequisites = parsed.prerequisites.map(String);
        }
        if (Array.isArray(parsed.estimatedSequence) && parsed.estimatedSequence.length > 0) {
          course.estimatedSequence = parsed.estimatedSequence.map(String);
        }
        if (typeof parsed.estimatedHours === 'number' && parsed.estimatedHours > 0) {
          course.estimatedHours = Math.round(parsed.estimatedHours);
        }
        if (
          Array.isArray(parsed.modules) &&
          parsed.modules.length > 0 &&
          parsed.modules.every(
            (m) =>
              m &&
              typeof m.title === 'string' &&
              Array.isArray(m.chapters) &&
              m.chapters.length > 0 &&
              m.chapters.every((ch) => ch && Array.isArray(ch.topics) && ch.topics.length > 0),
          )
        ) {
          course.modules = parsed.modules.map((mod, mIdx) => ({
            id: mod.id || `mod-${mIdx + 1}`,
            title: mod.title,
            chapters: mod.chapters.map((ch, cIdx) => ({
              id: ch.id || `ch-${mIdx + 1}-${cIdx + 1}`,
              title: ch.title || `Chapter ${cIdx + 1}`,
              topics: ch.topics.map((top, tIdx) => ({
                id: top.id || `top-${mIdx + 1}-${cIdx + 1}-${tIdx + 1}`,
                title: top.title || `Topic ${tIdx + 1}`,
                subtopics: Array.isArray(top.subtopics) ? top.subtopics.map(String) : [],
                lessonContent: String(top.lessonContent || ''),
                example: top.example ? String(top.example) : undefined,
                exercisePrompt: String(top.exercisePrompt || 'Summarize the key concept in your own words.'),
                exerciseSolution: String(top.exerciseSolution || 'Review the worked example and verify edge cases.'),
              })),
            })),
          }));
        }
        if (
          Array.isArray(parsed.practiceQuestions) &&
          parsed.practiceQuestions.length > 0 &&
          parsed.practiceQuestions.every(
            (q) => q && typeof q.prompt === 'string' && Array.isArray(q.options) && q.options.length >= 2,
          )
        ) {
          course.practiceQuestions = parsed.practiceQuestions.map((q, qIdx) => ({
            id: q.id || `gc-q${qIdx + 1}`,
            prompt: q.prompt,
            options: q.options.map(String),
            correctAnswer: q.options.includes(q.correctAnswer) ? q.correctAnswer : q.options[0],
            explanation: String(q.explanation || ''),
          }));
        }
        if (
          Array.isArray(parsed.projects) &&
          parsed.projects.length > 0 &&
          parsed.projects.every((p) => p && typeof p.title === 'string')
        ) {
          course.projects = parsed.projects.map((p) => ({
            title: p.title,
            objective: String(p.objective || ''),
            deliverables: Array.isArray(p.deliverables) ? p.deliverables.map(String) : [],
          }));
        }
      }
      course.llmConfigured = true;
    }

    // Persist generated course outline into existing Supabase `skills` table if configured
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
          const { data: domainRow } = await admin.from('domains').select('id').limit(1).maybeSingle();
          if (domainRow?.id) {
            const { error } = await admin.from('skills').upsert(
              {
                domain_id: domainRow.id,
                slug: course.slug,
                title: course.title,
                summary: course.description,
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
      course,
      llmConfigured,
      persistedToSupabase,
      aiLabel: 'AI-generated, not yet human-reviewed',
    });
  } catch {
    return NextResponse.json({ error: 'Unable to generate course.' }, { status: 400 });
  }
}
