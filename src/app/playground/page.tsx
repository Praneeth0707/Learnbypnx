'use client';

import { useState } from 'react';
import { Play, TerminalSquare } from 'lucide-react';
import {
  runCodeViaJudge,
  runJavaScriptInWorker,
  runPythonInPyodide,
  runSqlInBrowser,
  runTypeScriptInWorker,
  type SandboxRunResult,
} from '@/lib/sandbox';
import { ServiceNoticeBanner } from '@/components/ui/ServiceNoticeBanner';

type PlaygroundLang =
  | 'javascript'
  | 'typescript'
  | 'sql'
  | 'pyodide'
  | 'python'
  | 'java'
  | 'c'
  | 'cpp'
  | 'go'
  | 'rust';

const STARTERS: Record<PlaygroundLang, string> = {
  javascript: `// Isolated Web Worker JavaScript Sandbox\nconst scores = [82, 91, 76, 95, 88];\nconst avg = scores.reduce((a, b) => a + b, 0) / scores.length;\nconsole.log("Learner Count:", scores.length);\nconsole.log("Average Score:", avg.toFixed(1));`,
  typescript: `// TypeScript Sandbox (Browser Web Worker)\ninterface Learner {\n  name: string;\n  score: number;\n}\nconst topScore = (items: number[]): number => Math.max(...items);\nconsole.log("Highest Score:", topScore([88, 95, 91]));`,
  sql: `-- In-Browser SQLite (sql.js WASM) Sandbox\n-- Preloaded tables: learners, skills, products, orders\nSELECT l.name, p.name AS item, o.qty, (o.qty * p.price_inr) AS total_inr\nFROM orders o\nJOIN learners l ON l.id = o.learner_id\nJOIN products p ON p.id = o.product_id\nORDER BY total_inr DESC;`,
  pyodide: `# Python in Browser (Pyodide WASM — select numpy/pandas/scikit-learn above)\nimport math\nvalues = [4, 9, 16, 25]\nprint("Square roots:", [math.sqrt(v) for v in values])`,
  python: `# Python (Evaluated via Isolated FastAPI Judge)\ndef fibonacci(n):\n    a, b = 0, 1\n    out = []\n    for _ in range(n):\n        out.append(a)\n        a, b = b, a + b\n    return out\n\nprint("Fibonacci(8):", fibonacci(8))`,
  java: `// Java 21 (Evaluated via Isolated FastAPI Judge)\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello from Learnbypnx Java Judge!");\n  }\n}`,
  c: `// C Systems Sandbox (Evaluated via FastAPI Judge)\n#include <stdio.h>\nint main(void) {\n  printf("Sum 1..5 = %d\\n", 1+2+3+4+5);\n  return 0;\n}`,
  cpp: `// Modern C++20 Sandbox (Evaluated via FastAPI Judge)\n#include <iostream>\n#include <vector>\nint main() {\n  std::vector<int> nums = {2, 4, 6};\n  std::cout << "Size: " << nums.size() << std::endl;\n  return 0;\n}`,
  go: `// Go Sandbox (Evaluated via FastAPI Judge)\npackage main\nimport "fmt"\nfunc main() {\n  fmt.Println("Hello from Learnbypnx Go Judge!")\n}`,
  rust: `// Rust Sandbox (Evaluated via FastAPI Judge)\nfn main() {\n  let nums = [10, 20, 30];\n  println!("Sum: {}", nums.iter().sum::<i32>());\n}`,
};

const LANG_TABS: { id: PlaygroundLang; label: string }[] = [
  { id: 'javascript', label: 'JavaScript' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'sql', label: 'SQLite (sql.js)' },
  { id: 'pyodide', label: 'Python (Pyodide)' },
  { id: 'python', label: 'Python (Judge)' },
  { id: 'java', label: 'Java' },
  { id: 'c', label: 'C' },
  { id: 'cpp', label: 'C++' },
  { id: 'go', label: 'Go' },
  { id: 'rust', label: 'Rust' },
];

export default function PlaygroundPage() {
  const [language, setLanguage] = useState<PlaygroundLang>('javascript');
  const [code, setCode] = useState<string>(STARTERS.javascript);
  const [stdin, setStdin] = useState('');
  const [pyPackages, setPyPackages] = useState<('numpy' | 'pandas' | 'scikit-learn')[]>([]);
  const [result, setResult] = useState<SandboxRunResult | null>(null);
  const [running, setRunning] = useState(false);

  const switchLang = (lang: PlaygroundLang) => {
    setLanguage(lang);
    setCode(STARTERS[lang]);
    setResult(null);
  };

  const togglePyPkg = (pkg: 'numpy' | 'pandas' | 'scikit-learn') => {
    setPyPackages((prev) =>
      prev.includes(pkg) ? prev.filter((p) => p !== pkg) : [...prev, pkg],
    );
  };

  const handleRun = async () => {
    setRunning(true);
    let out: SandboxRunResult;
    if (language === 'javascript') {
      out = await runJavaScriptInWorker(code);
    } else if (language === 'typescript') {
      out = await runTypeScriptInWorker(code);
    } else if (language === 'sql') {
      out = await runSqlInBrowser(code);
    } else if (language === 'pyodide') {
      out = await runPythonInPyodide(code, pyPackages);
    } else {
      out = await runCodeViaJudge(language, code, stdin);
    }
    setResult(out);
    setRunning(false);
  };

  const usesRemoteJudge = ['python', 'java', 'c', 'cpp', 'go', 'rust'].includes(language);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="eyebrow">MULTI-LANGUAGE SANDBOXED PLAYGROUND</p>
      <h1 className="headline-hero mt-2">Execute safely in browser or isolated judge</h1>
      <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
        JavaScript & TypeScript run in an isolated Web Worker, SQL runs offline via SQLite WASM (<code>sql.js</code>), Python Pyodide loads NumPy/Pandas/Scikit-Learn on demand, and Java/C/C++/Go/Rust route to the isolated FastAPI Judge.
      </p>

      {usesRemoteJudge && (
        <div className="mt-6">
          <ServiceNoticeBanner
            serviceName={`Isolated ${language.toUpperCase()} Judge (services/code-judge)`}
            detail="Calls /api/judge -> CODE_JUDGE_URL. Start services/code-judge with required compilers or Docker, or use JavaScript/TypeScript/SQLite for instant offline browser execution."
          />
        </div>
      )}

      <div className="editorial-card mt-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Sandbox language">
            {LANG_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={language === tab.id}
                onClick={() => switchLang(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                  language === tab.id
                    ? 'bg-[var(--accent)] text-white'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-muted)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
          >
            <Play className="h-4 w-4" />
            {running ? 'Running...' : 'Run Code'}
          </button>
        </div>

        {language === 'pyodide' && (
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
            <span className="eyebrow">ON-DEMAND PACKAGES:</span>
            {(['numpy', 'pandas', 'scikit-learn'] as const).map((pkg) => (
              <label key={pkg} className="inline-flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={pyPackages.includes(pkg)}
                  onChange={() => togglePyPkg(pkg)}
                />
                <span>{pkg}</span>
              </label>
            ))}
          </div>
        )}

        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <label htmlFor="playground-editor" className="eyebrow block">
              EDITOR ({language.toUpperCase()})
            </label>
            <textarea
              id="playground-editor"
              rows={13}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            />
            {usesRemoteJudge && (
              <div>
                <label htmlFor="playground-stdin" className="eyebrow block">
                  OPTIONAL STDIN
                </label>
                <input
                  id="playground-stdin"
                  type="text"
                  value={stdin}
                  onChange={(e) => setStdin(e.target.value)}
                  placeholder="Standard input lines..."
                  className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 font-mono text-xs"
                />
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="eyebrow flex items-center gap-1.5">
                <TerminalSquare className="h-3.5 w-3.5" />
                OUTPUT CONSOLE
              </span>
              {result && (
                <span className="text-xs text-[var(--text-muted)]">
                  {result.engine} • {result.durationMs} ms
                </span>
              )}
            </div>

            <div className="mt-2 min-h-[280px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 font-mono text-xs">
              {!result ? (
                <p className="text-[var(--text-muted)]">Click &ldquo;Run Code&rdquo; to execute safely.</p>
              ) : (
                <>
                  {result.table && (
                    <div className="mb-4 overflow-x-auto">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-[var(--border-subtle)]">
                            {result.table.columns.map((c) => (
                              <th key={c} className="px-2 py-1.5 font-semibold">
                                {c}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {result.table.values.map((row, idx) => (
                            <tr key={idx} className="border-b border-[var(--border-subtle)]/50">
                              {row.map((cell, ci) => (
                                <td key={ci} className="px-2 py-1.5">
                                  {String(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {result.stdout && (
                    <pre className="whitespace-pre-wrap text-[var(--accent)]">{result.stdout}</pre>
                  )}
                  {result.stderr && (
                    <pre className="whitespace-pre-wrap text-red-600 dark:text-red-400">
                      {result.stderr}
                    </pre>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
