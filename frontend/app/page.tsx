import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-background text-text">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-sm font-bold text-accent-foreground"
              aria-hidden="true"
            >
              A
            </span>
            <span className="text-base font-semibold tracking-tight">
              AI Career Companion
            </span>
          </div>
          <Link
            href="/app/home"
            className="inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-4 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Open app
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-4 py-10 md:py-16">
        <section className="max-w-2xl space-y-5">
          <p className="inline-flex items-center rounded-control border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
            For students &amp; freshers in India (18+)
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Find real fresher jobs, know why you fit, fix what is missing, apply with confidence.
          </h1>
          <p className="text-base leading-relaxed text-muted">
            Every skill claim is grounded in your confirmed resume. You review and approve every draft before applying—no auto-submits, no guessed scores.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/app/home"
              className="inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-5 text-base font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              Go to Home
            </Link>
            <Link
              href="/app/applications"
              className="inline-flex min-h-11 items-center justify-center rounded-control border border-border bg-surface px-5 text-base font-medium text-text transition-colors hover:bg-background"
            >
              View Applications
            </Link>
          </div>
        </section>

        <section aria-labelledby="sample-match-heading" className="space-y-3">
          <div className="flex items-center gap-2">
            <h2 id="sample-match-heading" className="text-lg font-semibold">
              Transparent match breakdown
            </h2>
            <span className="rounded-control border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-muted">
              Sample
            </span>
          </div>

          <article className="rounded-card border border-border bg-surface p-5 space-y-4 max-w-xl">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-muted">Example Tech Pvt Ltd · Bengaluru</p>
                <h3 className="text-lg font-semibold">Junior Backend Engineer (Fresher)</h3>
                <p className="text-sm text-muted">Hybrid · Full-time</p>
              </div>
              <div className="rounded-control bg-background border border-border px-3 py-2 text-right">
                <p className="text-xl font-semibold text-accent">73 / 100</p>
                <p className="text-xs text-muted">Fit to listed requirements</p>
              </div>
            </div>

            <div className="grid gap-2 text-sm sm:grid-cols-2">
              <div className="rounded-control border border-border bg-background p-3">
                <p className="font-medium text-text">Matched skills</p>
                <p className="text-muted">Python, SQL, FastAPI, React</p>
              </div>
              <div className="rounded-control border border-border bg-background p-3">
                <p className="font-medium text-text">Missing skills</p>
                <p className="text-muted">Docker, AWS</p>
              </div>
            </div>

            <p className="text-xs text-muted">
              Sample illustration only. Real matches are computed deterministically from your confirmed resume and the job&apos;s listed requirements.
            </p>
          </article>
        </section>
      </main>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-sm text-muted">
          <p>AI Career Companion · Responsive Web</p>
          <p>Mobile-first · 18+ India</p>
        </div>
      </footer>
    </div>
  );
}
