import { ArrowUpRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function CertificationsSection() {
  return (
    <SectionRow id="certifications" index="04 // CERTIFICATIONS">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {portfolio.certifications.map((cert) => (
          <article
            key={cert.credlyUrl}
            className="flex flex-col justify-between rounded-lg border border-hairline p-4 transition-colors hover:border-control-border hover:bg-surface/50"
          >
            <div>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-subtle">
                [{cert.tier}]
              </span>
              <h2 className="mt-2 text-[15px] font-semibold leading-snug text-ink">
                {cert.name}
              </h2>
              <p className="mt-2 font-mono text-[11px] text-subtle tabular-nums-clean">
                {cert.issuer} · Issued {cert.issued} · Expires {cert.expires}
              </p>
            </div>
            <div className="mt-4">
              <a
                href={cert.credlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-accent transition-colors hover:text-accent-hover"
              >
                <span>Verify on Credly</span>
                <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </SectionRow>
  );
}
