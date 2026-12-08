import Link from 'next/link';
import { ArrowRight, BookOpen, Calculator, FlaskConical, Target } from 'lucide-react';

export default function AptitudeAcademyPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="eyebrow">LEARN BY PNX ACADEMY</p>
      <h1 className="headline-hero mt-2">Aptitude & Reasoning Academy</h1>
      <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
        Build speed, formula intuition, derivations, shortcuts, and puzzle accuracy for campus placements, SSC, Banking, GATE General Aptitude, UPSC CSAT, and TSPSC.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Link
          href="/learn/quantitative-aptitude/percentages"
          className="editorial-card editorial-card-interactive p-6"
        >
          <span className="tile-green inline-flex h-11 w-11 items-center justify-center rounded-[12px]">
            <BookOpen className="h-5 w-5" />
          </span>
          <p className="eyebrow mt-4">FEATURED TEXTBOOK CHAPTER</p>
          <h2 className="mt-1 text-lg font-semibold">
            Percentages, Successive Changes, Reverse Percentages & Profit/Loss
          </h2>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Full theory, fraction equivalents table, derivations, 5 worked examples, and 4 graded exercises with solutions.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
            Read Chapter <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/paths/quantitative-aptitude"
          className="editorial-card editorial-card-interactive p-6"
        >
          <span className="tile-blue inline-flex h-11 w-11 items-center justify-center rounded-[12px]">
            <Calculator className="h-5 w-5" />
          </span>
          <p className="eyebrow mt-4">COMPLETE 30-CHAPTER ROADMAP</p>
          <h2 className="mt-1 text-lg font-semibold">
            Quantitative Aptitude & Logical Reasoning Track
          </h2>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Number Systems, Time & Work, Speed/Distance, Permutations, Probability, Syllogisms, Seating Arrangements & DI.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
            Open Roadmap <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link href="/practice" className="editorial-card editorial-card-interactive p-6">
          <span className="tile-sand inline-flex h-11 w-11 items-center justify-center rounded-[12px]">
            <Target className="h-5 w-5" />
          </span>
          <h2 className="mt-4 text-lg font-semibold">Adaptive Practice Drills</h2>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Solve numerical, data interpretation, and assertion-reason questions with instant hints and KaTeX formulas.
          </p>
        </Link>

        <Link href="/lab" className="editorial-card editorial-card-interactive p-6">
          <span className="tile-green inline-flex h-11 w-11 items-center justify-center rounded-[12px]">
            <FlaskConical className="h-5 w-5" />
          </span>
          <h2 className="mt-4 text-lg font-semibold">Aptitude Logic & Finance Calculators</h2>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Interactive sequence puzzle games and compound growth calculators inside the Simulation Lab.
          </p>
        </Link>
      </div>
    </div>
  );
}
