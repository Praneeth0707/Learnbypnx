export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-2xl space-y-4 text-center">
        <div className="mx-auto h-3 w-40 animate-pulse rounded bg-[var(--border-subtle)]" />
        <div className="mx-auto h-10 w-80 animate-pulse rounded bg-[var(--border-subtle)]" />
        <div className="mx-auto h-12 w-full animate-pulse rounded-full bg-[var(--border-subtle)]" />
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="editorial-card h-52 animate-pulse p-6" />
        ))}
      </div>
    </div>
  );
}
