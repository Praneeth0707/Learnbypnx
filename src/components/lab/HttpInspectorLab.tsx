'use client';

import { useState } from 'react';
import { KeyRound, Send } from 'lucide-react';

export function HttpInspectorLab() {
  const [method, setMethod] = useState<'GET' | 'POST' | 'PUT' | 'DELETE'>('GET');
  const [endpoint, setEndpoint] = useState('/api/health');
  const [headersJson, setHeadersJson] = useState('{\n  "Content-Type": "application/json"\n}');
  const [bodyJson, setBodyJson] = useState('{\n  "topic": "FastAPI Rate Limiting"\n}');
  const [responseText, setResponseText] = useState<string>('');
  const [statusBadge, setStatusBadge] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // Safe client-side JWT decoder (inspects header & payload without verifying signature)
  const [jwtToken, setJwtToken] = useState(
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJsZWFybmVyXzAxIiwicm9sZSI6ImxlYXJuZXIiLCJpc3MiOiJsZWFybmJ5cG54In0.demo-signature',
  );

  const decodedJwt = (() => {
    try {
      const parts = jwtToken.trim().split('.');
      if (parts.length < 2) return 'Enter a 3-part JWT (header.payload.signature).';
      const decodeB64Url = (s: string) =>
        JSON.parse(atob(s.replace(/-/g, '+').replace(/_/g, '/')));
      return JSON.stringify(
        { header: decodeB64Url(parts[0]), payload: decodeB64Url(parts[1]) },
        null,
        2,
      );
    } catch {
      return 'Invalid Base64URL JWT structure.';
    }
  })();

  const handleSendRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResponseText('');
    try {
      const allowedLocal = ['/api/health', '/api/ai/roadmap', '/api/ai/tutor', '/api/contact'];
      if (allowedLocal.includes(endpoint.trim())) {
        const parsedHeaders = JSON.parse(headersJson || '{}') as Record<string, string>;
        const res = await fetch(endpoint.trim(), {
          method,
          headers: parsedHeaders,
          body: method === 'GET' ? undefined : bodyJson,
        });
        const text = await res.text();
        setStatusBadge(`${res.status} ${res.statusText}`);
        try {
          setResponseText(JSON.stringify(JSON.parse(text), null, 2));
        } catch {
          setResponseText(text);
        }
      } else {
        setStatusBadge('200 OK (Simulated REST Sandbox)');
        setResponseText(
          JSON.stringify(
            {
              simulated: true,
              method,
              url: endpoint,
              note: 'Safe sandbox echo. Use /api/health, /api/ai/roadmap, or /api/ai/tutor for live local API inspection.',
              parsedBody: method === 'GET' ? null : JSON.parse(bodyJson || '{}'),
            },
            null,
            2,
          ),
        );
      }
    } catch (err) {
      setStatusBadge('400 Client Request Error');
      setResponseText(err instanceof Error ? err.message : 'Invalid JSON headers or body');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">API & HTTP Request Inspector + JWT Decoder</h2>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Construct REST calls (`GET`, `POST`, `PUT`, `DELETE`), inspect live local endpoints (`/api/health`, `/api/ai/roadmap`) or simulated endpoints safely, and decode JWT payloads.
        </p>
      </div>

      <form onSubmit={handleSendRequest} className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <select
            aria-label="HTTP method"
            value={method}
            onChange={(e) => setMethod(e.target.value as 'GET' | 'POST' | 'PUT' | 'DELETE')}
            className="h-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-xs font-semibold"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
          <input
            type="text"
            aria-label="Endpoint path"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            className="h-10 min-w-[220px] flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 font-mono text-xs"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 text-xs font-medium text-white"
          >
            <Send className="h-3.5 w-3.5" />
            {loading ? 'Sending...' : 'Send Request'}
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="eyebrow block">HEADERS (JSON)</label>
            <textarea
              rows={4}
              value={headersJson}
              onChange={(e) => setHeadersJson(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 font-mono text-xs"
            />
          </div>
          <div>
            <label className="eyebrow block">REQUEST BODY (JSON)</label>
            <textarea
              rows={4}
              value={bodyJson}
              onChange={(e) => setBodyJson(e.target.value)}
              disabled={method === 'GET'}
              className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 font-mono text-xs disabled:opacity-50"
            />
          </div>
        </div>
      </form>

      {responseText && (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
          <p className="eyebrow">RESPONSE • {statusBadge}</p>
          <pre className="mt-2 max-h-56 overflow-auto font-mono text-xs text-[var(--accent)]">
            {responseText}
          </pre>
        </div>
      )}

      {/* JWT Decoder */}
      <div className="border-t border-[var(--border-subtle)] pt-5">
        <p className="eyebrow flex items-center gap-1.5">
          <KeyRound className="h-3.5 w-3.5" />
          JWT HEADER & PAYLOAD INSPECTOR (CLIENT-SIDE)
        </p>
        <input
          type="text"
          value={jwtToken}
          onChange={(e) => setJwtToken(e.target.value)}
          className="mt-2 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 font-mono text-xs"
        />
        <pre className="mt-3 overflow-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 font-mono text-xs">
          {decodedJwt}
        </pre>
      </div>
    </div>
  );
}
