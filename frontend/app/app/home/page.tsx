export default function HomePage() {
  return (
    <section className="space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Home</h1>
        <p className="text-base text-muted">
          Your dashboard for profile gaps, top matches, and job search will live here.
        </p>
      </header>
      <div className="rounded-card border border-border bg-surface p-5">
        <p className="text-sm text-muted">
          M01 App Shell active. Job feed and match modules will connect here next.
        </p>
      </div>
    </section>
  );
}
