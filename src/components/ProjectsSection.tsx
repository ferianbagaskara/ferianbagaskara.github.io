import { ArrowUpRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function ProjectsSection() {
  return (
    <SectionRow id="projects" index="02 // PROJECTS">
      <div className="space-y-8">
        {portfolio.projects.map((project) => (
          <article key={project.title}>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-[15px] font-semibold text-ink sm:text-base">
                {project.title}
              </h2>
              <span className="inline-flex items-center rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-subtle">
                {project.tag}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {project.outcome}
            </p>
            <p className="mt-2 font-mono text-[11px] text-subtle sm:text-xs">
              {project.stack.join(' · ')}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-8 border-t border-hairline pt-6">
        <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-subtle">
          Personal Builds
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {portfolio.personalBuilds.map((build) => (
            <article key={build.name}>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h4 className="text-[15px] font-semibold text-ink">
                  {build.name}
                </h4>
                {build.liveUrl && (
                  <a
                    href={build.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-xs text-accent transition-colors hover:text-accent-hover"
                  >
                    <span>Live</span>
                    <ArrowUpRight
                      size={12}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                )}
                {build.githubUrl && (
                  <a
                    href={build.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-xs text-accent transition-colors hover:text-accent-hover"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight
                      size={12}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {build.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </SectionRow>
  );
}
