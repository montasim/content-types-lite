import { Braces, FileCheck2, ScanSearch, ShieldCheck } from 'lucide-react';

import { Card } from '@/components/ui/card';

const features = [
  {
    path: '/parse',
    title: 'Parse without surprises',
    description:
      'Normalize casing, read parameters, and return null for malformed or duplicate values.',
    signature: 'parseContentType(header)',
    icon: ScanSearch,
  },
  {
    path: '/format',
    title: 'Format safely',
    description:
      'Quote parameter values correctly and reject control characters before they reach a header.',
    signature: 'formatContentType(type, params)',
    icon: Braces,
  },
  {
    path: '/match',
    title: 'Match useful ranges',
    description:
      'Handle exact values, image/* wildcards, and structured suffix patterns such as *+json.',
    signature: 'matchesMediaType(value, pattern)',
    icon: FileCheck2,
  },
  {
    path: '/guards',
    title: 'Narrow with confidence',
    description: 'Detect JSON-like, XML-like, textual, image, audio, and video content types.',
    signature: 'isJsonLike(contentType)',
    icon: ShieldCheck,
  },
] as const;

export function FeatureGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <Card
            key={feature.path}
            className={index === 0 ? 'border-primary/20 bg-primary/[0.035]' : undefined}
          >
            <article className="grid min-h-64 grid-cols-[3rem_1fr] gap-x-4 p-6 sm:p-7">
              <span className="grid size-12 place-items-center rounded-xl bg-accent text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-xs leading-4 font-semibold tracking-[0.12em] text-primary uppercase">
                  {feature.path}
                </p>
                <h3 className="mt-2 text-lg leading-7 font-bold tracking-[-0.015em]">
                  {feature.title}
                </h3>
              </div>
              <p className="col-start-2 mt-5 text-sm leading-6 text-muted-foreground">
                {feature.description}
              </p>
              <code className="col-start-2 mt-6 self-end overflow-x-auto font-mono text-xs leading-5 whitespace-nowrap text-muted-foreground">
                {feature.signature}
              </code>
            </article>
          </Card>
        );
      })}
    </div>
  );
}
