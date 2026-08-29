import { Link, createFileRoute } from '@tanstack/react-router';
import { ArrowRight, CheckCircle2, Code2 } from 'lucide-react';

import { FeatureGrid } from '@/components/home/feature-grid';
import { HeaderWorkbench } from '@/components/home/header-workbench';
import { InstallCommand } from '@/components/home/install-command';
import { PackageEcosystem } from '@/components/home/package-ecosystem';
import { Button } from '@/components/ui/button';
import { CodeBlock } from '@/components/ui/code-block';
import { siteConfig } from '@/data/site';

const quickStartCode = `import { JSON, withCharset } from 'content-types-lite'

const headers = {
  'Content-Type': withCharset(JSON),
}

// 'application/json; charset=utf-8'`;

export const Route = createFileRoute('/')({
  head: () => ({
    links: [{ rel: 'canonical', href: siteConfig.url }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main id="main-content">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_20%,oklch(0.91_0.06_260/.65),transparent_32%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 sm:py-24 lg:min-h-[730px] lg:grid-cols-[1.04fr_.96fr] lg:gap-20 lg:py-24">
          <div>
            <div className="font-mono text-xs leading-5 font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              Type-safe HTTP utilities
            </div>

            <h1 className="mt-7 max-w-2xl text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] text-balance sm:text-5xl sm:leading-[1.02] lg:text-6xl">
              HTTP content types, <span className="text-primary">handled correctly.</span>
            </h1>
            <p className="mt-7 max-w-[62ch] text-base leading-7 text-muted-foreground">
              Tiny, type-safe media type constants and focused utilities for parsing, formatting,
              matching, and validating{' '}
              <code className="rounded border bg-white px-1.5 py-0.5 font-mono text-sm text-foreground">
                Content-Type
              </code>{' '}
              headers.
            </p>

            <InstallCommand className="mt-8 max-w-xl" />

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link to="/docs">
                  Explore the API <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <a href={siteConfig.repository} target="_blank" rel="noreferrer">
                  <Code2 /> View on GitHub
                </a>
              </Button>
            </div>
          </div>

          <HeaderWorkbench />
        </div>
      </section>

      <section className="border-y bg-white" aria-label="Package qualities">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {[
            ['0', 'runtime dependencies'],
            ['ESM + CJS', 'modern and established runtimes'],
            ['Literal types', 'autocomplete included'],
            ['Subpath exports', 'tree-shakeable modules'],
          ].map(([value, label], index) => (
            <div
              key={value}
              className={`flex min-h-28 flex-col justify-center px-3 sm:px-6 ${index % 2 === 0 ? 'border-r' : ''} ${index < 2 ? 'border-b lg:border-b-0' : ''} lg:border-r lg:last:border-r-0`}
            >
              <strong className="font-mono text-sm font-semibold text-primary">{value}</strong>
              <span className="mt-2 text-xs leading-5 text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="max-w-3xl">
          <h2 className="text-3xl leading-[1.15] font-extrabold tracking-[-0.035em] sm:text-4xl sm:leading-[1.1]">
            Small surface.
            <br />
            Serious header work.
          </h2>
          <p className="mt-6 max-w-[62ch] text-base leading-7 text-muted-foreground">
            Keep common cases effortless and edge cases explicit. Each strict, side-effect-free
            utility is also available through a focused subpath export.
          </p>
        </div>
        <div className="mt-14">
          <FeatureGrid />
        </div>
      </section>

      <PackageEcosystem />

      <section className="border-y bg-secondary/70">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-24 lg:py-28">
          <div>
            <p className="font-mono text-xs leading-5 font-semibold tracking-[0.12em] text-primary uppercase">
              Quick start
            </p>
            <h2 className="mt-5 text-3xl leading-[1.15] font-extrabold tracking-[-0.035em] sm:text-4xl sm:leading-[1.1]">
              One import.
              <br />
              Correct headers.
            </h2>
            <p className="mt-6 max-w-[62ch] text-base leading-7 text-muted-foreground">
              Named constants preserve their literal TypeScript types. The frozen default export
              keeps existing 1.x code working.
            </p>
            <Button asChild variant="link" className="mt-5 h-auto p-0">
              <Link to="/docs">
                Read the documentation <ArrowRight />
              </Link>
            </Button>
          </div>
          <CodeBlock code={quickStartCode} label="response.ts" />
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-5 py-24 text-center sm:px-8 sm:py-28">
          <CheckCircle2 className="size-7 text-mint" aria-hidden="true" />
          <h2 className="mt-6 text-3xl leading-[1.15] font-extrabold tracking-[-0.035em] sm:text-4xl sm:leading-[1.1]">
            Make the header boring again.
          </h2>
          <p className="mt-5 max-w-[56ch] text-base leading-7 text-blue-100">
            Use the tiny utility that handles the sharp edges for you.
          </p>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="mt-8 bg-white text-primary hover:bg-blue-50"
          >
            <Link to="/playground">
              Try the playground <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
