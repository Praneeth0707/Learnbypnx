export interface SandboxRunResult {
  stdout: string;
  stderr: string;
  durationMs: number;
  engine: string;
  table?: { columns: string[]; values: unknown[][] };
}

/**
 * Lightweight client-side TypeScript type annotation stripper for Web Worker playground execution.
 */
export function stripLightweightTypeScript(tsCode: string): string {
  return tsCode
    .replace(/^(import|export)\s+type\s+.*?;\s*$/gm, '')
    .replace(/interface\s+\w+\s*\{[\s\S]*?\}/g, '')
    .replace(/type\s+\w+\s*=\s*[^;]+;/g, '')
    .replace(/:\s*(string|number|boolean|unknown|any|void|never)(\[\])?/g, '')
    .replace(/\s+as\s+(const|string|number|boolean|unknown|any)/g, '');
}

/**
 * Executes JavaScript inside an isolated Web Worker with a strict timeout.
 */
export async function runJavaScriptInWorker(
  code: string,
  timeoutMs = 2500,
): Promise<SandboxRunResult> {
  const start = performance.now();
  return new Promise((resolve) => {
    if (typeof Worker === 'undefined') {
      resolve({
        stdout: '',
        stderr: 'Web Workers are unavailable in this environment.',
        durationMs: 0,
        engine: 'js-web-worker',
      });
      return;
    }

    const workerScript = `
      self.onmessage = function(e) {
        const logs = [];
        const customConsole = {
          log: (...args) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
          error: (...args) => logs.push('ERROR: ' + args.map(String).join(' ')),
          warn: (...args) => logs.push('WARN: ' + args.map(String).join(' ')),
        };
        try {
          const fn = new Function('console', e.data);
          fn(customConsole);
          self.postMessage({ stdout: logs.join('\\n'), stderr: '' });
        } catch (err) {
          self.postMessage({ stdout: logs.join('\\n'), stderr: err && err.message ? err.message : String(err) });
        }
      };
    `;

    const blob = new Blob([workerScript], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);

    const timer = setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({
        stdout: '',
        stderr: `Execution timed out after ${timeoutMs}ms (infinite loop protection).`,
        durationMs: Math.round(performance.now() - start),
        engine: 'js-web-worker',
      });
    }, timeoutMs);

    worker.onmessage = (event) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({
        stdout: event.data.stdout ?? '',
        stderr: event.data.stderr ?? '',
        durationMs: Math.round(performance.now() - start),
        engine: 'js-web-worker',
      });
    };

    worker.onerror = (err) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({
        stdout: '',
        stderr: err.message || 'Worker execution failed',
        durationMs: Math.round(performance.now() - start),
        engine: 'js-web-worker',
      });
    };

    worker.postMessage(code);
  });
}

export async function runTypeScriptInWorker(code: string): Promise<SandboxRunResult> {
  const jsCode = stripLightweightTypeScript(code);
  const res = await runJavaScriptInWorker(jsCode);
  return { ...res, engine: 'ts-web-worker' };
}

/**
 * Executes SQLite queries directly in-browser using sql.js WASM served from /wasm/sql-wasm.wasm.
 */
export async function runSqlInBrowser(query: string): Promise<SandboxRunResult> {
  const start = performance.now();
  try {
    const initSqlJs = (await import('sql.js')).default;
    const SQL = await initSqlJs({
      locateFile: () => '/wasm/sql-wasm.wasm',
    });
    const db = new SQL.Database();
    db.run(`
      CREATE TABLE learners (id INTEGER PRIMARY KEY, name TEXT, domain TEXT, score INTEGER);
      INSERT INTO learners VALUES
        (1, 'Aarav', 'Python', 92),
        (2, 'Diya', 'Data Science', 88),
        (3, 'Karthik', 'Cloud', 95),
        (4, 'Meera', 'SQL', 91);
      CREATE TABLE skills (id INTEGER PRIMARY KEY, slug TEXT, title TEXT, level_count INTEGER);
      INSERT INTO skills VALUES
        (1, 'python-foundations', 'Python Foundations', 10),
        (2, 'sql-data-modeling', 'SQL & Data Modeling', 10),
        (3, 'electrical-fundamentals', 'Electrical Fundamentals', 10);
      CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price_inr INTEGER);
      INSERT INTO products VALUES
        (101, 'Arduino Starter Kit', 'Electronics', 1499),
        (102, 'Digital Multimeter', 'Tools', 850),
        (103, 'Algorithms Workbook', 'Books', 499);
      CREATE TABLE orders (id INTEGER PRIMARY KEY, learner_id INTEGER, product_id INTEGER, qty INTEGER);
      INSERT INTO orders VALUES
        (1001, 1, 103, 2),
        (1002, 2, 101, 1),
        (1003, 3, 102, 1);
    `);

    const results = db.exec(query);
    db.close();

    if (!results || results.length === 0) {
      return {
        stdout: 'Query executed successfully (0 rows returned).',
        stderr: '',
        durationMs: Math.round(performance.now() - start),
        engine: 'sql.js-wasm',
      };
    }

    const first = results[0];
    const header = first.columns.join(' | ');
    const rows = first.values.map((r: unknown[]) => r.join(' | ')).join('\n');

    return {
      stdout: `${header}\n${rows}`,
      stderr: '',
      durationMs: Math.round(performance.now() - start),
      engine: 'sql.js-wasm',
      table: { columns: first.columns, values: first.values },
    };
  } catch (err) {
    return {
      stdout: '',
      stderr: err instanceof Error ? err.message : 'SQL execution failed',
      durationMs: Math.round(performance.now() - start),
      engine: 'sql.js-wasm',
    };
  }
}

interface PyodideRuntime {
  loadPackage: (pkgs: string[]) => Promise<void>;
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (opts: { batched: (text: string) => void }) => void;
  setStderr: (opts: { batched: (text: string) => void }) => void;
}

declare global {
  interface Window {
    loadPyodide?: (opts?: { indexURL?: string }) => Promise<PyodideRuntime>;
    __learnbypnxPyodide?: PyodideRuntime;
  }
}

/**
 * Loads Pyodide on demand in the browser and optionally loads numpy, pandas, or scikit-learn.
 */
export async function runPythonInPyodide(
  code: string,
  packages: ('numpy' | 'pandas' | 'scikit-learn')[] = [],
): Promise<SandboxRunResult> {
  const start = performance.now();
  try {
    if (typeof window === 'undefined') {
      return { stdout: '', stderr: 'Pyodide requires a browser runtime.', durationMs: 0, engine: 'pyodide' };
    }

    if (!window.__learnbypnxPyodide) {
      if (!window.loadPyodide) {
        const scriptUrl =
          process.env.NEXT_PUBLIC_PYODIDE_URL ||
          'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js';
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement('script');
          script.src = scriptUrl;
          script.async = true;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error('Pyodide CDN unreachable in offline/sandboxed mode.'));
          document.head.appendChild(script);
        });
      }
      if (!window.loadPyodide) {
        throw new Error('Pyodide loader failed to initialize.');
      }
      window.__learnbypnxPyodide = await window.loadPyodide();
    }

    const py = window.__learnbypnxPyodide;
    if (packages.length > 0) {
      await py.loadPackage(packages);
    }

    const stdoutLines: string[] = [];
    const stderrLines: string[] = [];
    py.setStdout({ batched: (msg) => stdoutLines.push(msg) });
    py.setStderr({ batched: (msg) => stderrLines.push(msg) });

    await py.runPythonAsync(code);

    return {
      stdout: stdoutLines.join('\n'),
      stderr: stderrLines.join('\n'),
      durationMs: Math.round(performance.now() - start),
      engine: `pyodide-wasm${packages.length ? ` (${packages.join(', ')})` : ''}`,
    };
  } catch (err) {
    return {
      stdout: '',
      stderr:
        err instanceof Error
          ? `${err.message} Switch to FastAPI Judge or JavaScript/SQL tabs when running offline.`
          : 'Pyodide execution failed.',
      durationMs: Math.round(performance.now() - start),
      engine: 'pyodide-wasm',
    };
  }
}

/**
 * Evaluates code via the server proxy to the isolated FastAPI judge (Python, Java, C, C++, Go, Rust),
 * or transparently reports when the external judge microservice is not configured.
 */
export async function runCodeViaJudge(
  language: 'python' | 'java' | 'c' | 'cpp' | 'go' | 'rust',
  code: string,
  stdin = '',
): Promise<SandboxRunResult> {
  const start = performance.now();
  try {
    const res = await fetch('/api/judge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language,
        code,
        test_cases: [{ stdin, expected_stdout: '' }],
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      return {
        stdout: '',
        stderr:
          data.error ||
          'Code judge service not configured — see setup instructions in README.md.',
        durationMs: Math.round(performance.now() - start),
        engine: `fastapi-judge (${language})`,
      };
    }
    const first = data.results?.[0];
    return {
      stdout: first?.actual_stdout ?? '',
      stderr: first?.stderr ?? '',
      durationMs: data.elapsed_ms ?? Math.round(performance.now() - start),
      engine: `${data.execution_mode ?? 'fastapi-judge'} (${language})`,
    };
  } catch {
    return {
      stdout: '',
      stderr:
        'Code judge service unreachable — start services/code-judge or configure CODE_JUDGE_URL.',
      durationMs: Math.round(performance.now() - start),
      engine: `fastapi-judge (${language})`,
    };
  }
}

export async function runPythonViaJudge(code: string, stdin = ''): Promise<SandboxRunResult> {
  return runCodeViaJudge('python', code, stdin);
}
