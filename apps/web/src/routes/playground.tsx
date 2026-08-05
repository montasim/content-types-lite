import { Link, createFileRoute } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';

import { ContentTypePlayground } from '@/components/playground/content-type-playground';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/data/site';

export const Route = createFileRoute('/playground')({
  head: () => ({
    meta: [
      { title: 'Content-Type Playground - content-types-lite' },
      {
        name: 'description',
        content:
          'Parse, match, and safely format HTTP Content-Type headers in an interactive browser playground.',
      },
      { property: 'og:title', content: 'Content-Type Playground - content-types-lite' },
      { property: 'og:url', content: `${siteConfig.url}/playground` },
    ],
    links: [{ rel: 'canonical', href: `${siteConfig.url}/playground` }],
  }),
  component: PlaygroundPage,
});

function PlaygroundPage() {
  return (
    <main id="main-content">
      <section className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,oklch(0.9_0.07_260/.7),transparent_42%)]" />
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 sm:py-20">
          <p className="font-mono text-[10px] font-semibold tracking-[0.15em] text-primary uppercase">
            Content-Type lab
          </p>
          <h1 className="mt-6 text-5xl font-extrabold tracking-[-0.055em] text-balance sm:text-6xl">
            Inspect the header, not the filename.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
            Test the same strict parsing, formatting, matching, and guard behavior exposed by the
            package.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <ContentTypePlayground />
        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-xl border bg-white p-6 sm:flex-row">
          <div>
            <strong className="block text-sm">Ready to use it in code?</strong>
            <span className="mt-1 block text-xs text-muted-foreground">
              See every utility, return value, and edge-case note.
            </span>
          </div>
          <Button asChild variant="outline">
            <Link to="/docs">
              Open the docs <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
