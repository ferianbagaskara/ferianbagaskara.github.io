import type { ReactNode } from 'react';

interface SectionRowProps {
  id: string;
  index: string;
  children: ReactNode;
}

export function SectionRow({ id, index, children }: SectionRowProps) {
  return (
    <section
      id={id}
      className="scroll-mt-[100px] border-b border-hairline py-10 md:scroll-mt-[60px]"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[200px_1fr] md:gap-8">
        <div className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-subtle tabular-nums-clean md:pt-1">
          {index}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
