import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function PersonalBuildsSection() {
  return (
    <SectionRow id="personal-builds" index="05  PERSONAL BUILDS">
      <div className="divide-y divide-hairline-subtle">
        {portfolio.personalBuilds.map((build) => (
          <article
            key={build.name}
            className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:items-baseline"
          >
            <div className="min-w-0">
              <h2 className="text-[15px] font-semibold leading-snug text-ink">
                {build.name}
              </h2>
              <p className="mt-0.5 text-sm leading-relaxed text-muted">
                {build.summary}
              </p>
            </div>
            <div className="-my-2 flex shrink-0 items-center gap-2.5 text-[13px] font-medium sm:my-0 sm:gap-2">
              <a
                href={build.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center text-accent transition-colors hover:text-accent-hover lg:inline lg:min-h-0 lg:min-w-0"
              >
                <span className="underline underline-offset-4">
                  Live <span aria-hidden="true">↗</span>
                </span>
              </a>
              <span className="text-subtle" aria-hidden="true">
                ·
              </span>
              <a
                href={build.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center text-accent transition-colors hover:text-accent-hover lg:inline lg:min-h-0 lg:min-w-0"
              >
                <span className="underline underline-offset-4">
                  GitHub <span aria-hidden="true">↗</span>
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </SectionRow>
  );
}
