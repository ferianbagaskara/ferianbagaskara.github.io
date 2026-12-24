import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function OverviewSection() {
  const { name, role, summary, availability, domains, experienceYears } =
    portfolio.overview;

  return (
    <SectionRow id="overview" index="01 // OVERVIEW">
      <h1 className="text-[32px] font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[36px]">
        {name}
      </h1>
      <p className="mt-1.5 text-base font-medium text-muted sm:text-lg">
        {role}
      </p>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        {summary}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-ink">
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-status"
            aria-hidden="true"
          />
          {availability}
        </span>
        <span className="font-mono text-[11px] text-subtle tabular-nums-clean">
          {domains.join(' · ')} · {experienceYears}
        </span>
      </div>
    </SectionRow>
  );
}
