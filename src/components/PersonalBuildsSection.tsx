import { ArrowUpRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function PersonalBuildsSection() {
  return (
    <SectionRow id="personal-builds" index="05" title="Personal Builds">
      <div className="entry-list">
        {portfolio.personalBuilds.map((build) => (
          <article key={build.name} className="linked-entry">
            <div className="entry-copy"><h3>{build.name}</h3><p>{build.summary}</p></div>
            <div className="entry-actions">
              <a href={build.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link"
                aria-label={`Live ${build.name} app (opens in a new tab)`}>
                Live <ArrowUpRight size={14} aria-hidden="true" className="external-arrow" />
              </a>
              <a href={build.githubUrl} target="_blank" rel="noopener noreferrer" className="text-link"
                aria-label={`${build.name} GitHub repository (opens in a new tab)`}>
                GitHub <ArrowUpRight size={14} aria-hidden="true" className="external-arrow" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </SectionRow>
  );
}
