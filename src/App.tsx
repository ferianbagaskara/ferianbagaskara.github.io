import { portfolio } from './data/portfolio';

export default function App() {
  return (
    <main className="mx-auto max-w-[1040px] px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">
        01 // SCAFFOLD READY
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-ink">
        {portfolio.overview.name}
      </h1>
      <p className="mt-2 text-sm text-muted">
        Run Phase 2 in Antigravity to build the Swiss Architectural Grid sections.
      </p>
    </main>
  );
}
