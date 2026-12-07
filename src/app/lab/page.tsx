'use client';

import { useState } from 'react';
import { runSqlInBrowser } from '@/lib/sandbox';
import { AlgorithmCanvasLab } from '@/components/lab/AlgorithmCanvasLab';
import { HttpInspectorLab } from '@/components/lab/HttpInspectorLab';

const LABS = [
  { id: 'algo-canvas', title: '1. Visual Algo & DS Canvas (Sort/BST/Graph/DP)' },
  { id: 'http-inspector', title: '2. API & HTTP Request Inspector + JWT' },
  { id: 'sorting', title: '3. Quick Sorting Stepper' },
  { id: 'binary-search', title: '4. Binary Search Stepper' },
  { id: 'sql-db', title: '5. SQL Sample DB Playground' },
  { id: 'network', title: '6. Network Packet Simulator' },
  { id: 'linux', title: '7. Linux Terminal Emulator' },
  { id: 'physics', title: '8. Math & Physics Plotter' },
  { id: 'aptitude', title: '9. Aptitude Logic Game' },
  { id: 'communication', title: '10. Communication Role-Play' },
  { id: 'interview', title: '11. Mock Interview Simulator' },
  { id: 'finance', title: '12. Financial & Business Calculator' },
] as const;

export default function VisualLabPage() {
  const [activeLab, setActiveLab] = useState<(typeof LABS)[number]['id']>('algo-canvas');

  // 1. Sorting state
  const [arr, setArr] = useState([42, 17, 68, 25, 90, 12, 54]);
  const [sortStepMsg, setSortStepMsg] = useState('Click "Step Pass" to perform one bubble comparison pass.');

  // 2. Binary Search state
  const sortedArr = [5, 12, 19, 27, 34, 48, 63, 79, 91];
  const [bsTarget, setBsTarget] = useState(48);
  const [bsRange, setBsRange] = useState({ lo: 0, hi: sortedArr.length - 1, mid: 4, found: false });

  // 3. SQL state
  const [sqlOut, setSqlOut] = useState('');

  // 4. Network state
  const [netStep, setNetStep] = useState(0);

  // 5. Linux emulator state
  const [linuxInput, setLinuxInput] = useState('');
  const [linuxLog, setLinuxLog] = useState<string[]>([
    'learnbypnx@sandbox:~$ help',
    'Available commands: ls, pwd, whoami, uname, cat README.txt, clear',
  ]);

  // 6. Physics projectile state
  const [velocity, setVelocity] = useState(25);
  const [angleDeg, setAngleDeg] = useState(45);

  // 7. Aptitude game
  const [aptGuess, setAptGuess] = useState('');
  const [aptFeedback, setAptFeedback] = useState('');

  // 8. Communication role-play
  const [commSituation, setCommSituation] = useState('');
  const [commAction, setCommAction] = useState('');
  const [commResult, setCommResult] = useState('');

  // 9. Interview prompt index
  const [interviewIdx, setInterviewIdx] = useState(0);
  const interviewPrompts = [
    'Explain a time you solved a confusing problem step by step.',
    'Why should we keep verified source URLs attached to career claims?',
    'Walk through how you debug an unexpected off-by-one bug.',
  ];

  // 10. Finance state
  const [principal, setPrincipal] = useState(50000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(5);

  const runSortPass = () => {
    const next = [...arr];
    let swaps = 0;
    for (let i = 0; i < next.length - 1; i++) {
      if (next[i] > next[i + 1]) {
        [next[i], next[i + 1]] = [next[i + 1], next[i]];
        swaps++;
      }
    }
    setArr(next);
    setSortStepMsg(swaps === 0 ? 'Array is completely sorted!' : `Completed pass with ${swaps} swap(s).`);
  };

  const stepBinarySearch = () => {
    const { lo, hi } = bsRange;
    if (lo > hi) return;
    const mid = Math.floor((lo + hi) / 2);
    if (sortedArr[mid] === bsTarget) {
      setBsRange({ lo, hi, mid, found: true });
    } else if (sortedArr[mid] < bsTarget) {
      setBsRange({ lo: mid + 1, hi, mid, found: false });
    } else {
      setBsRange({ lo, hi: mid - 1, mid, found: false });
    }
  };

  const runLinuxCmd = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = linuxInput.trim();
    if (!cmd) return;
    if (cmd === 'clear') {
      setLinuxLog([]);
      setLinuxInput('');
      return;
    }
    const responses: Record<string, string> = {
      ls: 'README.txt  lessons/  sql/  notes.md',
      pwd: '/home/learnbypnx/workspace',
      whoami: 'learnbypnx-student',
      uname: 'Linux learnbypnx-emu 6.8.0-sandbox x86_64',
      'cat README.txt': 'Welcome to the Learnbypnx Linux Emulator. Practice commands safely!',
      help: 'Available commands: ls, pwd, whoami, uname, cat README.txt, clear',
    };
    const reply = responses[cmd] ?? `bash: ${cmd}: command not in simulated subset (try "help")`;
    setLinuxLog((prev) => [...prev, `learnbypnx@sandbox:~$ ${cmd}`, reply]);
    setLinuxInput('');
  };

  const rad = (angleDeg * Math.PI) / 180;
  const g = 9.81;
  const rangeM = ((velocity * velocity * Math.sin(2 * rad)) / g).toFixed(1);
  const maxHeightM = ((velocity * velocity * Math.sin(rad) ** 2) / (2 * g)).toFixed(1);

  const compoundTotal = Math.round(principal * Math.pow(1 + rate / 100, years));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="eyebrow">INTERACTIVE VISUAL SIMULATION LAB</p>
      <h1 className="headline-hero mt-2">10 Hands-On Browser Labs</h1>
      <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
        Explore algorithms, SQL databases, network handshakes, Linux commands, projectile physics, and financial math interactively.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <nav aria-label="Simulation labs" className="editorial-card space-y-1 p-3">
          {LABS.map((lab) => (
            <button
              key={lab.id}
              type="button"
              onClick={() => setActiveLab(lab.id)}
              className={`w-full rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                activeLab === lab.id
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-primary)] hover:bg-[var(--bg-page)]'
              }`}
            >
              {lab.title}
            </button>
          ))}
        </nav>

        <section className="editorial-card p-6 sm:p-8">
          {activeLab === 'algo-canvas' && <AlgorithmCanvasLab />}
          {activeLab === 'http-inspector' && <HttpInspectorLab />}
          {activeLab === 'sorting' && (
            <div>
              <h2 className="text-xl font-semibold">Sorting & Data Structure Visualizer</h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{sortStepMsg}</p>
              <div className="mt-6 flex h-44 items-end gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
                {arr.map((val, idx) => (
                  <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-lg bg-[var(--accent)] transition-all"
                      style={{ height: `${val * 1.4}px` }}
                    />
                    <span className="text-xs font-semibold">{val}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={runSortPass}
                  className="rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-medium text-white"
                >
                  Step Pass
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setArr([42, 17, 68, 25, 90, 12, 54]);
                    setSortStepMsg('Reset unsorted array.');
                  }}
                  className="rounded-full border border-[var(--border-subtle)] px-5 py-2 text-xs font-medium"
                >
                  Reset Array
                </button>
              </div>
            </div>
          )}

          {activeLab === 'binary-search' && (
            <div>
              <h2 className="text-xl font-semibold">Binary Search Step Animator</h2>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                <label htmlFor="bs-target">Target:</label>
                <select
                  id="bs-target"
                  value={bsTarget}
                  onChange={(e) => {
                    setBsTarget(Number(e.target.value));
                    setBsRange({ lo: 0, hi: sortedArr.length - 1, mid: 4, found: false });
                  }}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1"
                >
                  {sortedArr.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={stepBinarySearch}
                  className="rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-medium text-white"
                >
                  Step Comparison
                </button>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {sortedArr.map((val, idx) => {
                  const inWindow = idx >= bsRange.lo && idx <= bsRange.hi;
                  const isMid = idx === bsRange.mid;
                  return (
                    <div
                      key={val}
                      className={`flex h-14 w-14 flex-col items-center justify-center rounded-xl border text-sm font-semibold ${
                        isMid
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                          : inWindow
                            ? 'border-[var(--border-hover)] bg-[var(--bg-surface)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-page)] opacity-35'
                      }`}
                    >
                      <span>{val}</span>
                      <span className="text-[10px]">[{idx}]</span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-sm text-[var(--text-muted)]">
                {bsRange.found
                  ? `Found ${bsTarget} at index ${bsRange.mid}!`
                  : `Search bounds: lo=${bsRange.lo}, hi=${bsRange.hi}`}
              </p>
            </div>
          )}

          {activeLab === 'sql-db' && (
            <div>
              <h2 className="text-xl font-semibold">SQL Sample Database Lab (sql.js WASM)</h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Run curated analytical queries directly against an in-browser SQLite database.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    const r = await runSqlInBrowser(
                      'SELECT name, domain, score FROM learners ORDER BY score DESC;',
                    );
                    setSqlOut(r.stdout || r.stderr);
                  }}
                  className="rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white"
                >
                  Top Learners Query
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const r = await runSqlInBrowser(
                      'SELECT COUNT(*) AS total, ROUND(AVG(score), 1) AS avg_score FROM learners;',
                    );
                    setSqlOut(r.stdout || r.stderr);
                  }}
                  className="rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium"
                >
                  Aggregate Stats Query
                </button>
              </div>
              <pre className="mt-4 min-h-32 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 font-mono text-xs">
                {sqlOut || 'Click a query preset above to execute via sql.js WASM.'}
              </pre>
            </div>
          )}

          {activeLab === 'network' && (
            <div>
              <h2 className="text-xl font-semibold">TCP 3-Way Handshake & HTTPS Simulator</h2>
              <div className="mt-6 space-y-3">
                {[
                  '1. DNS Lookup: Client resolves learnbypnx.org -> IP address.',
                  '2. TCP SYN: Client sends synchronization packet to server port 443.',
                  '3. TCP SYN-ACK: Server acknowledges and allocates socket buffer.',
                  '4. TCP ACK + TLS Handshake: Encrypted session established cleanly.',
                ].map((label, idx) => (
                  <div
                    key={label}
                    className={`rounded-xl border p-3 text-sm ${
                      idx <= netStep
                        ? 'border-[var(--accent)] bg-[#E6EFE9]/60 dark:bg-[#1F3227]/60'
                        : 'border-[var(--border-subtle)] opacity-50'
                    }`}
                  >
                    {label}
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setNetStep((s) => (s + 1) % 4)}
                className="mt-4 rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-medium text-white"
              >
                Next Packet Hop
              </button>
            </div>
          )}

          {activeLab === 'linux' && (
            <div>
              <h2 className="text-xl font-semibold">Linux Terminal Emulator</h2>
              <div className="mt-4 h-56 overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[#111613] p-4 font-mono text-xs text-[#8FC0A4]">
                {linuxLog.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
              <form onSubmit={runLinuxCmd} className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={linuxInput}
                  onChange={(e) => setLinuxInput(e.target.value)}
                  placeholder="Type ls, pwd, whoami, cat README.txt, or clear..."
                  className="h-10 flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 font-mono text-xs"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[var(--accent)] px-4 text-xs font-medium text-white"
                >
                  Run
                </button>
              </form>
            </div>
          )}

          {activeLab === 'physics' && (
            <div>
              <h2 className="text-xl font-semibold">Projectile Motion & Kinematics Simulator</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-medium">
                  Initial Velocity: {velocity} m/s
                  <input
                    type="range"
                    min={5}
                    max={60}
                    value={velocity}
                    onChange={(e) => setVelocity(Number(e.target.value))}
                    className="mt-1 w-full"
                  />
                </label>
                <label className="text-xs font-medium">
                  Launch Angle: {angleDeg}°
                  <input
                    type="range"
                    min={10}
                    max={85}
                    value={angleDeg}
                    onChange={(e) => setAngleDeg(Number(e.target.value))}
                    className="mt-1 w-full"
                  />
                </label>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
                  <p className="eyebrow">HORIZONTAL RANGE</p>
                  <p className="mt-1 text-2xl font-semibold">{rangeM} m</p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
                  <p className="eyebrow">PEAK HEIGHT</p>
                  <p className="mt-1 text-2xl font-semibold">{maxHeightM} m</p>
                </div>
              </div>
            </div>
          )}

          {activeLab === 'aptitude' && (
            <div>
              <h2 className="text-xl font-semibold">Aptitude Pattern & Ratio Puzzle</h2>
              <p className="mt-2 text-sm">
                Find the next number in the sequence: <strong>3, 8, 15, 24, 35, ?</strong>
              </p>
              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={aptGuess}
                  onChange={(e) => setAptGuess(e.target.value)}
                  placeholder="Enter next number..."
                  className="h-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
                />
                <button
                  type="button"
                  onClick={() =>
                    setAptFeedback(
                      aptGuess.trim() === '48'
                        ? 'Correct! Differences increase by +2 (+5, +7, +9, +11, +13 => 35 + 13 = 48).'
                        : 'Try looking at the difference between consecutive terms.',
                    )
                  }
                  className="rounded-full bg-[var(--accent)] px-5 text-xs font-medium text-white"
                >
                  Verify
                </button>
              </div>
              {aptFeedback && <p className="mt-3 text-xs text-[var(--accent)]">{aptFeedback}</p>}
            </div>
          )}

          {activeLab === 'communication' && (
            <div className="space-y-3">
              <h2 className="text-xl font-semibold">STAR Communication Builder</h2>
              <input
                type="text"
                value={commSituation}
                onChange={(e) => setCommSituation(e.target.value)}
                placeholder="Situation / Task (1 sentence)..."
                className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
              />
              <input
                type="text"
                value={commAction}
                onChange={(e) => setCommAction(e.target.value)}
                placeholder="Action you took..."
                className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
              />
              <input
                type="text"
                value={commResult}
                onChange={(e) => setCommResult(e.target.value)}
                placeholder="Measurable Result..."
                className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
              />
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-xs">
                <strong>Structured Output:</strong>{' '}
                {commSituation || commAction || commResult
                  ? `When ${commSituation || '[situation]'}, I ${commAction || '[action]'}, resulting in ${commResult || '[result]'}.`
                  : 'Fill the fields above to preview your crisp STAR response.'}
              </div>
            </div>
          )}

          {activeLab === 'interview' && (
            <div>
              <h2 className="text-xl font-semibold">Structured Mock Interview Simulator</h2>
              <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5">
                <p className="eyebrow">PROMPT {interviewIdx + 1} OF 3</p>
                <p className="mt-2 text-base font-medium">{interviewPrompts[interviewIdx]}</p>
              </div>
              <button
                type="button"
                onClick={() => setInterviewIdx((i) => (i + 1) % interviewPrompts.length)}
                className="mt-4 rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-medium text-white"
              >
                Next Interview Question
              </button>
            </div>
          )}

          {activeLab === 'finance' && (
            <div>
              <h2 className="text-xl font-semibold">Compound Growth & Business Calculator</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <label className="text-xs font-medium">
                  Principal (₹)
                  <input
                    type="number"
                    value={principal}
                    onChange={(e) => setPrincipal(Number(e.target.value))}
                    className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3"
                  />
                </label>
                <label className="text-xs font-medium">
                  Annual Rate (%)
                  <input
                    type="number"
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3"
                  />
                </label>
                <label className="text-xs font-medium">
                  Years
                  <input
                    type="number"
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="mt-1 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3"
                  />
                </label>
              </div>
              <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
                <p className="eyebrow">FUTURE VALUE</p>
                <p className="mt-1 text-2xl font-semibold">₹{compoundTotal.toLocaleString('en-IN')}</p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
