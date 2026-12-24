import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function ExperienceSection() {
  return (
    <SectionRow id="experience" index="03 // EXPERIENCE">
      <div className="space-y-8">
        {portfolio.experience.map((item) => (
          <article key={`${item.role}-${item.period}`}>
            <h2 className="text-[15px] font-semibold text-ink sm:text-base">
              {item.role}
            </h2>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted">
              <span>{item.organization}</span>
              <span className="text-subtle" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-xs text-subtle tabular-nums-clean">
                {item.period}
              </span>
            </p>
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
