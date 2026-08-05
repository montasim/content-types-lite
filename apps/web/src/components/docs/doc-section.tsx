import type { ReactNode } from 'react';

interface DocSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
}

export function DocSection({ id, eyebrow, title, description, children }: DocSectionProps) {
  return (
    <section id={id} className="scroll-mt-24 border-b py-16 first:pt-0 sm:py-20">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[9px] font-semibold tracking-[0.15em] text-primary uppercase">
          {eyebrow}
        </p>
        <a
          href={`#${id}`}
          className="px-2 font-mono text-sm text-muted-foreground hover:text-primary"
          aria-label={`Link to ${title}`}
        >
          #
        </a>
      </div>
      <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">{title}</h2>
      {description ? (
        <div className="mt-5 text-sm leading-7 text-muted-foreground [&_code]:rounded [&_code]:border [&_code]:bg-white [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[.85em]">
          {description}
        </div>
      ) : null}
      {children ? <div className="mt-8">{children}</div> : null}
    </section>
  );
}
