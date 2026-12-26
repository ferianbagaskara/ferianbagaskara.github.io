import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function OverviewSection() {
  const { name, role, summary, meta } = portfolio.overview;
  const metaItems = meta.split(' · ');

  return (
    <SectionRow id="overview" index="01  OVERVIEW">
      <h1 className="text-[30px] font-bold leading-tight tracking-[-0.025em] text-ink sm:text-[34px]">
        {name}
      </h1>
      <p className="mt-1.5 text-base font-medium text-muted sm:text-[17px]">
        {role}
      </p>
      <p className="mt-3.5 text-[15px] leading-relaxed text-muted">
        {summary}
      </p>
      <p className="mt-4 flex flex-col gap-1 font-mono text-xs text-subtle tabular-nums-clean sm:block">
        {metaItems.map((item, index) => (
          <span key={item}>
            {index > 0 && (
              <span className="hidden sm:inline" aria-hidden="true">
                {' · '}
              </span>
            )}
            <span>{item}</span>
          </span>
        ))}
      </p>
    </SectionRow>
  );
}
