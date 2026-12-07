'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Curriculum Feedback');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      });
      const data = await res.json();
      setStatus(data.message || data.error || 'Submitted.');
      if (res.ok) {
        setName('');
        setEmail('');
        setMessage('');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <p className="eyebrow">CONTACT LEARNBYPNX</p>
      <h1 className="headline-hero mt-2">Report corrections or suggest a domain</h1>
      <p className="mt-3 text-[var(--text-muted)]">
        Found an outdated official exam link or want to contribute as a subject reviewer? Write to us below.
      </p>

      <form onSubmit={handleSubmit} className="editorial-card mt-8 space-y-4 p-6 sm:p-8">
        <div>
          <label htmlFor="contact-name" className="eyebrow block">
            YOUR NAME
          </label>
          <input
            id="contact-name"
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="eyebrow block">
            EMAIL ADDRESS
          </label>
          <input
            id="contact-email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
          />
        </div>

        <div>
          <label htmlFor="contact-topic" className="eyebrow block">
            TOPIC
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
          >
            <option>Curriculum Feedback</option>
            <option>Official Source Correction</option>
            <option>Volunteer as Subject Reviewer</option>
            <option>Institutional Partnership</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-msg" className="eyebrow block">
            MESSAGE
          </label>
          <textarea
            id="contact-msg"
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {submitting ? 'Sending...' : 'Send Message'}
        </button>

        {status && (
          <p role="status" className="rounded-xl bg-[var(--bg-page)] p-3 text-xs text-[var(--accent)]">
            {status}
          </p>
        )}
      </form>
    </div>
  );
}
