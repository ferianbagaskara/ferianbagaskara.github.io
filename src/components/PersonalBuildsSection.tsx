import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function PersonalBuildsSection() {
  return (
    <SectionRow id="personal-builds" index="05  PERSONAL BUILDS">
      <div className="divide-y divide-hairline-subtle">
        {portfolio.personalBuilds.map((build) => (
          <article
            key={build.name}
            className="flex flex-col gap-1.5 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <div className="min-w-0">
              <h2 className="text-[15px] font-semibold leading-snug text-ink">
                {build.name}
              </h2>
              <p className="mt-0.5 text-sm leading-relaxed text-muted">
                {build.summary}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-[13px] font-medium">
              <a
                href={build.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
              >
                Live <span aria-hidden="true">↗</span>
              </a>
              <span className="text-subtle" aria-hidden="true">
                ·
              </span>
              <a
                href={build.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </SectionRow>
  );
}
