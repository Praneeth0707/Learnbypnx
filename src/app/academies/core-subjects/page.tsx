import Link from 'next/link';
import { ArrowRight, Atom, BookOpen, Calculator, Database, GitBranch } from 'lucide-react';

export default function CoreSubjectsAcademyPage() {
  const featured = [
    {
      href: '/learn/python-foundations/python-functions',
      icon: BookOpen,
      tone: 'green' as const,
      eyebrow: 'PROGRAMMING TEXTBOOK',
      title: 'Python Functions, Scope, Closures & Generators',
      desc: 'Positional/keyword args, *args/**kwargs, LEGB scope, recursion, lambdas, closures & generators.',
    },
    {
      href: '/learn/python-foundations/python-decorators',
      icon: BookOpen,
      tone: 'blue' as const,
      eyebrow: 'ADVANCED PYTHON',
      title: 'Python Decorators & Higher-Order Wrappers',
      desc: '@functools.wraps, parameterized decorators, stacking order & production retry/timing patterns.',
    },
    {
      href: '/learn/sql-data-modeling/sql-joins',
      icon: Database,
      tone: 'sand' as const,
      eyebrow: 'DATABASES TEXTBOOK',
      title: 'SQL Joins (INNER, LEFT, FULL, SELF)',
      desc: 'Relational normalization, NULL traps, cardinality checks & runnable in-browser SQLite queries.',
    },
    {
      href: '/learn/data-structures-algorithms/linked-lists',
      icon: GitBranch,
      tone: 'blue' as const,
      eyebrow: 'DATA STRUCTURES',
      title: 'Linked Lists (Singly, Doubly & Floyd Cycle)',
      desc: 'Memory model, array comparison, 3-pointer reversal, dummy nodes & runnable JS implementation.',
    },
    {
      href: '/learn/mathematics-linear-algebra/quadratic-equations',
      icon: Calculator,
      tone: 'green' as const,
      eyebrow: 'MATHEMATICS TEXTBOOK',
      title: 'Quadratic Equations & Formula Derivation',
      desc: 'Completing the square derivation, discriminant Δ, Vieta’s formulas, vertex & word problems.',
    },
    {
      href: '/paths/electrical-fundamentals',
      icon: Atom,
      tone: 'sand' as const,
      eyebrow: 'ENGINEERING & SCIENCES',
      title: 'Electrical, Clinical Care, Physics & Accounting',
      desc: 'Explore non-software core subjects from Level 0 Foundations to professional practice.',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="eyebrow">CORE SUBJECTS ACADEMY</p>
      <h1 className="headline-hero mt-2">Textbook-Grade Core Foundations</h1>
      <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
        Jump straight into our peer-reviewed, complete textbook chapters across Python, SQL, Data Structures, Mathematics, Sciences, Engineering, and Accounting.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((item) => {
          const Icon = item.icon;
          const toneClass =
            item.tone === 'green' ? 'tile-green' : item.tone === 'blue' ? 'tile-blue' : 'tile-sand';
          return (
            <Link
              key={item.href}
              href={item.href}
              className="editorial-card editorial-card-interactive flex flex-col justify-between p-6"
            >
              <div>
                <span className={`${toneClass} inline-flex h-11 w-11 items-center justify-center rounded-[12px]`}>
                  <Icon className="h-5 w-5" />
                </span>
                <p className="eyebrow mt-4">{item.eyebrow}</p>
                <h2 className="mt-1 text-lg font-semibold">{item.title}</h2>
                <p className="mt-2 text-xs text-[var(--text-muted)]">{item.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                Open Chapter <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
