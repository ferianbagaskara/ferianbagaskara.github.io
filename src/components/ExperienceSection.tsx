import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function ExperienceSection() {
  return (
    <SectionRow id="experience" index="03  EXPERIENCE">
      <div className="divide-y divide-hairline-subtle">
        {portfolio.experience.map((item) => (
          <article
            key={`${item.role}-${item.period}`}
            className="py-6 first:pt-0 last:pb-0"
          >
            <div className="grid grid-cols-1 gap-y-0.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-x-4">
              <h2 className="text-[15px] font-semibold text-ink sm:col-start-1 sm:row-start-1 sm:text-base">
                {item.role}
              </h2>
              <p className="text-sm text-muted sm:col-start-1 sm:row-start-2">
                {item.organization}
              </p>
              <span className="mt-0.5 font-mono text-xs text-subtle tabular-nums-clean sm:col-start-2 sm:row-start-1 sm:mt-0 sm:justify-self-end">
                {item.period}
              </span>
            </div>
            <ul className="mt-3 space-y-1.5">
              {item.impacts.map((impact) => (
                <li
                  key={impact}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                >
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-subtle"
                    aria-hidden="true"
                  />
                  <span>{impact}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionRow>
  );
}
