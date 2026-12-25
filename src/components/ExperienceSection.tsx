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
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <h2 className="text-[15px] font-semibold text-ink sm:text-base">
                {item.role}
              </h2>
              <span className="shrink-0 font-mono text-xs text-subtle tabular-nums-clean">
                {item.period}
              </span>
            </div>
            <p className="mt-0.5 text-sm text-muted">{item.organization}</p>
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
