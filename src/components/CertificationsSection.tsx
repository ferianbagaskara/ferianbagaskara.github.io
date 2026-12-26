import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function CertificationsSection() {
  return (
    <SectionRow id="certifications" index="04  CERTIFICATIONS">
      <div className="divide-y divide-hairline-subtle">
        {portfolio.certifications.map((cert) => (
          <article
            key={cert.credlyUrl}
            className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:items-baseline"
          >
            <div className="min-w-0">
              <h2 className="text-[15px] font-semibold leading-snug text-ink">
                {cert.name}
              </h2>
              <p className="mt-0.5 text-xs text-muted tabular-nums-clean">
                {cert.issuer} · {cert.issued} – {cert.expires}
              </p>
            </div>
            <a
              href={cert.credlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="-my-2 inline-flex min-h-11 min-w-11 w-fit shrink-0 items-center text-[13px] font-medium text-accent transition-colors hover:text-accent-hover sm:my-0 lg:inline lg:min-h-0 lg:min-w-0"
            >
              <span className="underline underline-offset-4">
                Verify <span aria-hidden="true">↗</span>
              </span>
            </a>
          </article>
        ))}
      </div>
    </SectionRow>
  );
}
