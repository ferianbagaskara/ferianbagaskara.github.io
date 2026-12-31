import type { ReactNode } from 'react';

interface SectionRowProps {
  id: string;
  index: string;
  title: string;
  isLast?: boolean;
  children: ReactNode;
}

export function SectionRow({ id, index, title, isLast = false, children }: SectionRowProps) {
  const isOverview = id === 'overview';
  return (
    <section id={id} tabIndex={-1} aria-labelledby={isOverview ? 'portfolio-name' : `${id}-heading`}
      className={`section-row${isLast ? ' section-row-last' : ''}`}>
      {isOverview ? (
        <div className="section-label" aria-hidden="true"><span>{index}</span> {title}</div>
      ) : (
        <h2 id={`${id}-heading`} className="section-label"><span aria-hidden="true">{index}</span> {title}</h2>
      )}
      <div className="section-content">{children}</div>
    </section>
  );
}
