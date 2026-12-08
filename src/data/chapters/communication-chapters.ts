import type { LessonData } from '@/lib/types';

export const COMMUNICATION_TEXTBOOK_CHAPTERS: LessonData[] = [
  {
    slug: 'english-tenses',
    skillSlug: 'communication-leadership',
    chapterGroup: 'Communication Academy — Grammar & Spoken Clarity',
    title: 'English Tenses: Complete 12-Tense System, Spoken English & Workplace Communication',
    levelNumber: 1,
    levelLabel: 'Level 1 — Foundations of Clear English',
    orderInLevel: 1,
    estimatedMinutes: 40,
    status: 'published',
    isFullTextbookChapter: true,
    aiGenerated: false,
    humanReviewedBy: 'LEARN BY PNX Curriculum Board',
    humanReviewedAt: '2026-12-08',
    learningObjectives: [
      'Understand how English combines 3 Time Frames (Present, Past, Future) with 4 Aspects (Simple, Continuous, Perfect, Perfect Continuous).',
      'Choose the accurate tense in daily conversation, emails, status updates, and job interviews.',
      'Spot and repair high-frequency tense errors (such as confusing Present Perfect with Simple Past, or overusing -ing with stative verbs).',
      'Practice natural workplace dialogues and tense transformation drills with complete explanations.',
    ],
    prerequisitesList: [
      { title: 'Basic Subject–Verb–Object Sentence Structure', href: '/academies/communication' },
    ],
    referencesList: [
      'Cambridge Grammar of English — Tense and Aspect Systems',
      'Oxford Practical English Usage — Verb Forms & Time Expressions',
    ],
    relatedLessons: [
      { title: 'Git: Branching & Merging', href: '/learn/git-github-mastery/git-branching-merging' },
    ],
    summary:
      'Complete textbook chapter for the Communication Academy: how all 12 English tenses express time and completion, realistic spoken & workplace conversations, common error repairs, and exercises.',
    sections: [
      {
        number: 1,
        id: 'sec-a-intro',
        title: 'A. Introduction — Why Tense Accuracy Changes How People Understand You',
        content:
          'In English, verb tense does two jobs simultaneously: it locates an action in time (Past, Present, or Future) and reveals its aspect—whether the action is habitual, actively in progress, already completed with present impact, or continuing across a duration.',
        paragraphs: [
          'Imagine saying to your project manager during a Monday morning stand-up: "I finish the report" versus "I finished the report" versus "I have been finishing the report since Saturday." Although every sentence uses the same base verb "finish", each communicates a completely different reality! One sounds like a routine habit, the second confirms the report is done and ready to send, and the third signals it is still incomplete after two days of effort.',
          'Many learners memorize twelve disconnected formulas and freeze when speaking because they try to translate word-for-word from their native language. Instead of memorizing isolated charts, this chapter teaches tenses as a logical 3 × 4 grid built on meaning. Once you understand the four aspects—Simple, Continuous, Perfect, and Perfect Continuous—all twelve tenses become intuitive.',
        ],
      },
      {
        number: 2,
        id: 'sec-b-matrix',
        title: 'B. The Complete 12-Tense Grid (Time × Aspect)',
        content:
          'Every English tense sits at the intersection of one Time (Present, Past, Future) and one Aspect (Simple, Continuous, Perfect, Perfect Continuous).',
        tables: [
          {
            caption: 'The 12 English Tenses with Structure & Core Meaning',
            headers: ['Aspect', 'Present', 'Past', 'Future'],
            rows: [
              [
                'Simple (Fact / Habit / Single Event)',
                'V1 / V1+s — "She writes code daily."',
                'V2 (ed / irregular) — "She wrote the report yesterday."',
                'will + V1 — "She will present tomorrow."',
              ],
              [
                'Continuous (Action in Progress)',
                'am/is/are + V-ing — "She is testing the app now."',
                'was/were + V-ing — "She was testing when the power went out."',
                'will be + V-ing — "She will be traveling at 9 AM."',
              ],
              [
                'Perfect (Completed Before Reference Point)',
                'has/have + V3 — "She has sent the email." (relevant now)',
                'had + V3 — "She had already left before I arrived."',
                'will have + V3 — "By Friday, she will have finished."',
              ],
              [
                'Perfect Continuous (Duration Up to Point)',
                'has/have been + V-ing — "She has been studying for 2 hours."',
                'had been + V-ing — "She had been waiting for 30 mins before the bus came."',
                'will have been + V-ing — "Next month, she will have been working here 3 years."',
              ],
            ],
          },
        ],
      },
      {
        number: 3,
        id: 'sec-c-deep',
        title: 'C. Detailed Guide to the Most Confused Tense Pairs',
        content:
          'Mastering four crucial contrasts solves over 80% of spoken and written tense mistakes.',
        paragraphs: [
          '1. Simple Present vs Present Continuous: Use Simple Present for permanent truths, schedules, and routines ("Our clinic opens at 8 AM"; "I commute by metro"). Use Present Continuous ONLY for actions happening right around now or temporary current projects ("I am commuting by bus this week while the metro station is under repair"). Remember: Stative verbs describing thoughts, feelings, or possession—like know, believe, understand, own, prefer—almost NEVER take -ing! Say "I know the answer", NOT "I am knowing the answer."',
          '2. Simple Past vs Present Perfect: Use Simple Past whenever a finished past time marker is stated or implied ("I graduated in 2024"; "I called him ten minutes ago"). Use Present Perfect (`has/have + V3`) when the exact past time is unspecified and the result matters RIGHT NOW ("I have attached the invoice—please check your inbox"; "Have you ever visited Warangal?"). Never mix a finished past time marker with Present Perfect ("I have seen him yesterday" is incorrect -> "I saw him yesterday").',
          '3. Past Simple vs Past Perfect ("The Earlier Past"): When narrating two past events, use Past Perfect (`had + V3`) for the action that happened FIRST, and Simple Past for the action that followed: "By the time we reached the station, the train had already departed."',
          '4. Since vs For in Perfect Continuous: Use `since` with a starting point in time ("since 9:00 AM", "since 2022", "since Monday") and `for` with a duration ("for two hours", "for three years"). Never say "I am working here since 2023"—because it started in the past and continues now, use Present Perfect Continuous: "I have been working here since 2023."',
        ],
      },
      {
        number: 4,
        id: 'sec-d-diagram',
        title: 'D. Visual Timeline: How Past Perfect, Simple Past, Present Perfect & Future Relate',
        content:
          'Visualizing where each tense sits relative to "NOW" removes guesswork immediately.',
        mermaidDiagram: `flowchart LR
  P2["Earlier Past: had + V3 (Past Perfect)"] --> P1["Finished Past: V2 (Simple Past)"]
  P1 -->|"Unspecified time, affects NOW"| NOW["NOW: Simple / Continuous / has+V3"]
  NOW --> F1["Future: will + V1 / will have + V3"]`,
        diagramExplanation:
          'Diagram Explanation: Past Perfect (`had left`) always anchors earlier than Simple Past (`arrived`). Present Perfect (`has finished`) bridges a past completion directly into NOW, whereas Simple Past (`finished yesterday`) stays closed inside the past.',
      },
      {
        number: 5,
        id: 'sec-e-dialogues',
        title: 'E. Realistic Spoken English & Workplace Conversations',
        content:
          'Read these realistic conversations aloud to hear how natural tense shifts sound in daily life and job interviews.',
        paragraphs: [
          'Conversation 1 — Workplace Stand-Up Update: Manager: "How is the billing bug fix going, Kiran?" Kiran: "I identified the root cause yesterday evening [Simple Past — finished yesterday]. I have pushed the fix to our test branch [Present Perfect — completed with present impact], and right now I am waiting for the automated checks to finish [Present Continuous — happening now]. Once they pass, I will share the preview link before noon [Simple Future]."',
          'Conversation 2 — Job Interview (Experience & Continuity): Interviewer: "Tell me about your SQL background." Candidate: "I learned SQL during my second year of college [Simple Past]. Over the past eight months, I have been building clinic inventory reports using PostgreSQL [Present Perfect Continuous — started in past, ongoing], and last month I redesigned three slow queries that cut report time in half [Simple Past]."',
        ],
      },
      {
        number: 6,
        id: 'sec-f-corrections',
        title: 'F. Common Mistakes: Incorrect vs Improved Examples',
        content:
          'Compare these common learner sentences against their natural, grammatically accurate versions.',
        tables: [
          {
            caption: 'High-Frequency Tense Error Repairs',
            headers: ['Incorrect Sentence', 'Why It Fails', 'Correct & Natural Version'],
            rows: [
              ['I am knowing him since five years.', 'Stative verb "know" + duration needs Present Perfect, and "for" precedes duration.', 'I have known him for five years.'],
              ['He has submitted the form yesterday.', 'Finished time marker "yesterday" requires Simple Past, not Present Perfect.', 'He submitted the form yesterday.'],
              ['I am working in this hospital from 2021.', '"From" + ongoing duration from past to present needs Present Perfect Continuous + "since".', 'I have been working in this hospital since 2021.'],
              ['Did you checked the email?', 'After auxiliary "Did", always use the base verb V1, never V2.', 'Did you check the email?'],
              ['When I reached home, my sister left.', 'Ambiguous order if sister left earlier.', 'When I reached home, my sister had already left.'],
            ],
          },
        ],
      },
      {
        number: 7,
        id: 'sec-g-exercises',
        title: 'G. Practice Exercises & Detailed Solutions',
        content: 'Complete each sentence or fix the error before checking the explanations.',
        exercises: [
          {
            level: 'Basic',
            prompt: 'Choose the correct form: "Every morning, Priya ____ (takes / is taking) the 7:30 AM bus to campus."',
            hint: '"Every morning" signals a recurring routine.',
            solution: '"takes" (Simple Present is used for daily habits and schedules).',
          },
          {
            level: 'Intermediate',
            prompt: 'Fix the sentence: "We have completed the client presentation last Tuesday."',
            hint: 'Check the explicit past time phrase "last Tuesday".',
            solution: '"We completed the client presentation last Tuesday." (Finished time markers require Simple Past, not Present Perfect.)',
          },
          {
            level: 'Advanced',
            prompt: 'Fill in the blanks: "By the time the ambulance ____ (arrive), the neighbors ____ already ____ (clear) the doorway."',
            hint: 'Clearing the doorway happened BEFORE the ambulance arrived.',
            solution: '"arrived" (Simple Past) ... "had" already "cleared" (Past Perfect for the earlier past event).',
          },
          {
            level: 'Expert',
            prompt: 'Rewrite this email line professionally: "I am writing to you because I am waiting for your reply since Monday and I didn’t got any update."',
            hint: 'Fix "waiting... since Monday" (ongoing duration) and "didn’t got" (did + base verb).',
            solution: '"I am writing to follow up, as I have been waiting for your reply since Monday and have not received an update yet."',
          },
        ],
      },
      {
        number: 8,
        id: 'sec-h-revision',
        title: 'H. Revision Checklist & Next Steps',
        content:
          'Anchor every sentence by asking two questions: (1) When is the reference time (Past, Now, Future)? (2) Is the action habitual/finished (Simple), in progress (Continuous), completed with impact (Perfect), or ongoing over a duration (Perfect Continuous)?',
        paragraphs: [
          'Next Steps: Practice Writing Clear Workplace Emails, STAR Behavioral Interview Storytelling, and Active vs Passive Voice in the Communication Academy.',
        ],
      },
    ],
  },
];
