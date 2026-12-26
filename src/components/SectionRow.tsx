import type { ReactNode } from 'react';

interface SectionRowProps {
  id: string;
  index: string;
  isLast?: boolean;
  children: ReactNode;
}

export function SectionRow({
  id,
  index,
  isLast = false,
  children,
}: SectionRowProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-[68px] py-8 md:scroll-mt-[64px] md:py-10 ${
        isLast ? '' : 'border-b border-hairline'
      }`}
    >
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-[180px_1fr] md:gap-8">
        <div className="whitespace-pre font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-subtle tabular-nums-clean md:pt-1">
          {index}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
