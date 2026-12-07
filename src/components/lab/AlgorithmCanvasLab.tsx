'use client';

import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, StepForward } from 'lucide-react';

type AlgoMode = 'sorting' | 'bst' | 'graph' | 'dp';

interface BstNode {
  val: number;
  left: BstNode | null;
  right: BstNode | null;
}

function insertBst(root: BstNode | null, val: number): BstNode {
  if (!root) return { val, left: null, right: null };
  if (val < root.val) return { ...root, left: insertBst(root.left, val) };
  if (val > root.val) return { ...root, right: insertBst(root.right, val) };
  return root;
}

function inorderBst(root: BstNode | null, out: number[] = []): number[] {
  if (!root) return out;
  inorderBst(root.left, out);
  out.push(root.val);
  inorderBst(root.right, out);
  return out;
}

const GRAPH_NODES = [
  { id: 'A', x: 60, y: 80 },
  { id: 'B', x: 180, y: 35 },
  { id: 'C', x: 180, y: 125 },
  { id: 'D', x: 310, y: 35 },
  { id: 'E', x: 310, y: 125 },
  { id: 'F', x: 430, y: 80 },
];

const GRAPH_EDGES = [
  { from: 'A', to: 'B', w: 4 },
  { from: 'A', to: 'C', w: 2 },
  { from: 'B', to: 'D', w: 5 },
  { from: 'C', to: 'B', w: 1 },
  { from: 'C', to: 'E', w: 8 },
  { from: 'D', to: 'F', w: 2 },
  { from: 'E', to: 'F', w: 3 },
  { from: 'D', to: 'E', w: 1 },
];

const DIJKSTRA_STEPS = [
  { visited: ['A'], dist: { A: 0, B: 4, C: 2, D: '∞', E: '∞', F: '∞' }, note: 'Start at A (dist=0). Relax neighbors B(4) and C(2).' },
  { visited: ['A', 'C'], dist: { A: 0, B: 3, C: 2, D: '∞', E: 10, F: '∞' }, note: 'Pop smallest unvisited C(2). Relax A->C->B = 3 (<4) and E = 10.' },
  { visited: ['A', 'C', 'B'], dist: { A: 0, B: 3, C: 2, D: 8, E: 10, F: '∞' }, note: 'Pop B(3). Relax D = 3 + 5 = 8.' },
  { visited: ['A', 'C', 'B', 'D'], dist: { A: 0, B: 3, C: 2, D: 8, E: 9, F: 10 }, note: 'Pop D(8). Relax E = min(10, 8+1)=9 and F = 8+2=10.' },
  { visited: ['A', 'C', 'B', 'D', 'E'], dist: { A: 0, B: 3, C: 2, D: 8, E: 9, F: 10 }, note: 'Pop E(9). Edge E->F gives 12 (>10), keep F=10.' },
  { visited: ['A', 'C', 'B', 'D', 'E', 'F'], dist: { A: 0, B: 3, C: 2, D: 8, E: 9, F: 10 }, note: 'Reached F! Shortest path A -> C -> B -> D -> F has total cost 10.' },
];

export function AlgorithmCanvasLab() {
  const [mode, setMode] = useState<AlgoMode>('sorting');
  const [speedMs, setSpeedMs] = useState(500);
  const [playing, setPlaying] = useState(false);

  // Sorting state
  const [sortArr, setSortArr] = useState([52, 19, 74, 33, 88, 14, 61, 27]);
  const [sortPointer, setSortPointer] = useState(0);
  const [sortNote, setSortNote] = useState('Press Play or Step to watch adjacent comparisons.');

  // BST state
  const [bstValues, setBstValues] = useState([40, 20, 60, 10, 30, 50]);
  const [bstInput, setBstInput] = useState('70');

  // Graph Dijkstra/BFS state
  const [graphAlg, setGraphAlg] = useState<'dijkstra' | 'bfs' | 'dfs'>('dijkstra');
  const [graphStep, setGraphStep] = useState(0);

  // DP Knapsack table state
  const items = [
    { name: 'Item 1 (w=1, v=15)', w: 1, v: 15 },
    { name: 'Item 2 (w=3, v=40)', w: 3, v: 40 },
    { name: 'Item 3 (w=4, v=50)', w: 4, v: 50 },
  ];
  const capacity = 5;
  const [dpRowReveal, setDpRowReveal] = useState(1);

  const dpMatrix = useMemo(() => {
    const dp: number[][] = Array.from({ length: items.length + 1 }, () =>
      Array(capacity + 1).fill(0),
    );
    for (let i = 1; i <= items.length; i++) {
      const { w, v } = items[i - 1];
      for (let c = 0; c <= capacity; c++) {
        dp[i][c] = w <= c ? Math.max(dp[i - 1][c], dp[i - 1][c - w] + v) : dp[i - 1][c];
      }
    }
    return dp;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const bstRoot = useMemo(() => {
    let root: BstNode | null = null;
    for (const v of bstValues) root = insertBst(root, v);
    return root;
  }, [bstValues]);

  const stepSort = () => {
    setSortArr((prev) => {
      const next = [...prev];
      const i = sortPointer;
      if (next[i] > next[i + 1]) {
        [next[i], next[i + 1]] = [next[i + 1], next[i]];
        setSortNote(`Swapped ${next[i + 1]} and ${next[i]} at indices ${i}, ${i + 1}.`);
      } else {
        setSortNote(`Checked indices ${i}, ${i + 1}: already ordered.`);
      }
      return next;
    });
    setSortPointer((p) => (p + 1) % (sortArr.length - 1));
  };

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      if (mode === 'sorting') {
        stepSort();
      } else if (mode === 'graph') {
        setGraphStep((s) => (s + 1) % DIJKSTRA_STEPS.length);
      } else if (mode === 'dp') {
        setDpRowReveal((r) => (r >= items.length ? 0 : r + 1));
      }
    }, speedMs);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, mode, speedMs, sortPointer]);

  const bfsOrder = ['A', 'B', 'C', 'D', 'E', 'F'];
  const dfsOrder = ['A', 'B', 'D', 'E', 'F', 'C'];
  const activeDijkstra = DIJKSTRA_STEPS[graphStep];
  const visitedSet =
    graphAlg === 'dijkstra'
      ? activeDijkstra.visited
      : graphAlg === 'bfs'
        ? bfsOrder.slice(0, graphStep + 1)
        : dfsOrder.slice(0, graphStep + 1);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Visual Algorithm & Data Structure Sandbox</h2>
          <p className="text-xs text-[var(--text-muted)]">
            Interactive canvas with play/pause, speed controls, and step-by-step state explanations.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-medium text-white"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => {
              if (mode === 'sorting') stepSort();
              if (mode === 'graph') setGraphStep((s) => (s + 1) % DIJKSTRA_STEPS.length);
              if (mode === 'dp') setDpRowReveal((r) => (r >= items.length ? 0 : r + 1));
            }}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3.5 py-1.5 text-xs font-medium"
          >
            <StepForward className="h-3.5 w-3.5" />
            Step
          </button>
          <label className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            Speed
            <input
              type="range"
              min={150}
              max={1200}
              step={50}
              value={speedMs}
              onChange={(e) => setSpeedMs(Number(e.target.value))}
            />
          </label>
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'sorting', label: 'Sorting Canvas' },
            { id: 'bst', label: 'Binary Search Tree (BST)' },
            { id: 'graph', label: 'Graph BFS / DFS / Dijkstra' },
            { id: 'dp', label: 'Dynamic Programming Table' },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setPlaying(false);
              setMode(m.id);
            }}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
              mode === m.id
                ? 'bg-[var(--accent)] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-muted)]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === 'sorting' && (
        <div>
          <div className="flex h-48 items-end gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
            {sortArr.map((val, idx) => {
              const active = idx === sortPointer || idx === sortPointer + 1;
              return (
                <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                  <div
                    className={`w-full rounded-t-lg transition-all ${
                      active ? 'bg-[#6B5335] dark:bg-[#D4B78C]' : 'bg-[var(--accent)]'
                    }`}
                    style={{ height: `${val * 1.45}px` }}
                  />
                  <span className="text-xs font-semibold">{val}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[var(--text-muted)]">{sortNote}</span>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setSortArr([52, 19, 74, 33, 88, 14, 61, 27]);
                setSortPointer(0);
                setSortNote('Reset unsorted array.');
              }}
              className="inline-flex items-center gap-1 underline"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        </div>
      )}

      {mode === 'bst' && (
        <div className="space-y-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const num = Number(bstInput);
              if (!Number.isNaN(num) && !bstValues.includes(num)) {
                setBstValues((prev) => [...prev, num]);
              }
            }}
            className="flex gap-2"
          >
            <input
              type="number"
              value={bstInput}
              onChange={(e) => setBstInput(e.target.value)}
              className="h-9 w-28 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-xs"
            />
            <button
              type="submit"
              className="rounded-full bg-[var(--accent)] px-4 text-xs font-medium text-white"
            >
              Insert into BST
            </button>
            <button
              type="button"
              onClick={() => setBstValues([40, 20, 60, 10, 30, 50])}
              className="rounded-full border border-[var(--border-subtle)] px-3 text-xs"
            >
              Reset
            </button>
          </form>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-xs">
            <p>
              <strong>Insertion Order:</strong> {bstValues.join(' → ')}
            </p>
            <p className="mt-2">
              <strong>In-Order Traversal (Always Sorted):</strong>{' '}
              {inorderBst(bstRoot).join(' , ')}
            </p>
            <p className="mt-2 text-[var(--text-muted)]">
              Invariant: Every node in the left subtree is strictly smaller than the parent; every node in the right subtree is strictly larger.
            </p>
          </div>
        </div>
      )}

      {mode === 'graph' && (
        <div className="space-y-4">
          <div className="flex gap-2">
            {(['dijkstra', 'bfs', 'dfs'] as const).map((alg) => (
              <button
                key={alg}
                type="button"
                onClick={() => {
                  setGraphAlg(alg);
                  setGraphStep(0);
                }}
                className={`rounded-full px-3 py-1 text-xs font-medium uppercase ${
                  graphAlg === alg
                    ? 'bg-[var(--bg-pill)] text-[var(--text-primary)] font-semibold'
                    : 'border border-[var(--border-subtle)] text-[var(--text-muted)]'
                }`}
              >
                {alg}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
            <svg viewBox="0 0 490 165" className="h-44 w-full max-w-lg">
              {GRAPH_EDGES.map((e) => {
                const n1 = GRAPH_NODES.find((n) => n.id === e.from)!;
                const n2 = GRAPH_NODES.find((n) => n.id === e.to)!;
                const mx = (n1.x + n2.x) / 2;
                const my = (n1.y + n2.y) / 2 - 6;
                return (
                  <g key={`${e.from}-${e.to}`}>
                    <line
                      x1={n1.x}
                      y1={n1.y}
                      x2={n2.x}
                      y2={n2.y}
                      stroke="currentColor"
                      strokeOpacity={0.3}
                      strokeWidth={2}
                    />
                    <text x={mx} y={my} fontSize="11" fill="currentColor" opacity={0.7}>
                      {e.w}
                    </text>
                  </g>
                );
              })}
              {GRAPH_NODES.map((n) => {
                const active = visitedSet.includes(n.id);
                return (
                  <g key={n.id}>
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={18}
                      fill={active ? '#2F4B3C' : '#FFFFFF'}
                      stroke="#2F4B3C"
                      strokeWidth={2}
                    />
                    <text
                      x={n.x}
                      y={n.y + 4}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="bold"
                      fill={active ? '#FFFFFF' : '#1F2421'}
                    >
                      {n.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 text-xs">
            {graphAlg === 'dijkstra' ? (
              <>
                <p>
                  <strong>Distances:</strong>{' '}
                  {Object.entries(activeDijkstra.dist)
                    .map(([k, v]) => `${k}:${v}`)
                    .join(' | ')}
                </p>
                <p className="mt-1 text-[var(--text-muted)]">{activeDijkstra.note}</p>
              </>
            ) : (
              <p>
                <strong>{graphAlg.toUpperCase()} Visit Order:</strong> {visitedSet.join(' → ')}
              </p>
            )}
          </div>
        </div>
      )}

      {mode === 'dp' && (
        <div className="space-y-3">
          <p className="text-xs text-[var(--text-muted)]">
            0/1 Knapsack DP Table (Capacity 0..5). Step forward to fill rows from base case 0.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-center text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)]">
                  <th className="px-2 py-2 text-left">Item</th>
                  {[0, 1, 2, 3, 4, 5].map((c) => (
                    <th key={c} className="px-2 py-2">
                      Cap {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dpMatrix.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={`border-b border-[var(--border-subtle)]/60 ${
                      rIdx <= dpRowReveal ? '' : 'opacity-20'
                    }`}
                  >
                    <td className="px-2 py-2 text-left font-medium">
                      {rIdx === 0 ? '0 Items (Base)' : items[rIdx - 1].name}
                    </td>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-2 py-2 font-mono">
                        {rIdx <= dpRowReveal ? cell : '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
