import { ArrowUpRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function CertificationsSection() {
  return (
    <SectionRow id="certifications" index="04" title="Certifications">
      <div className="entry-list">
        {portfolio.certifications.map((cert) => (
          <article key={cert.credlyUrl} className="linked-entry">
            <div className="entry-copy">
              <h3>{cert.name}</h3>
              <p className="entry-meta">{cert.issuer} · {cert.issued} – {cert.expires}</p>
            </div>
            <a href={cert.credlyUrl} target="_blank" rel="noopener noreferrer" className="text-link"
              aria-label={`Verify ${cert.name} (opens in a new tab)`}>
              Verify <ArrowUpRight size={14} aria-hidden="true" className="external-arrow" />
            </a>
          </article>
        ))}
      </div>
    </SectionRow>
  );
}
