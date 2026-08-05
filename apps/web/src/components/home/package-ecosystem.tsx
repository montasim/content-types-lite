import { ArrowUpRight, Boxes, Database } from 'lucide-react';

import { Button } from '@/components/ui/button';

const developerPackages = [
  {
    name: 'mime-types-lite',
    description: 'MIME constants and helpers for APIs, uploads, and file extensions.',
  },
  {
    name: 'http-status-lite',
    description: 'Standards-backed HTTP status codes for browsers and Node.js.',
  },
  {
    name: 'client-parser',
    description: 'User-Agent, Client Hints, device, browser, and bot classification.',
  },
  {
    name: 'address-bd',
    description: 'Bilingual Bangladesh address data and search utilities.',
  },
] as const;

const addressPackages = [
  ['@address-bd/schema', 'Shared contracts'],
  ['@address-bd/locations', 'Canonical places'],
  ['@address-bd/census', 'Village demographics'],
  ['@address-bd/education-institutions', 'BANBEIS institutions'],
  ['@address-bd/health-facilities', 'DGHS facilities'],
  ['@address-bd/postal', 'Post offices'],
  ['@address-bd/municipalities', 'Paurashava records'],
  ['@address-bd/public-safety', 'Safety observations'],
  ['@address-bd/roads', 'Road statistics'],
  ['@address-bd/villages', 'Village identities'],
  ['@address-bd/wards', 'Rural and urban wards'],
] as const;

function npmPackageUrl(name: string) {
  return `https://www.npmjs.com/package/${name}`;
}

export function PackageEcosystem() {
  return (
    <section className="border-y bg-white" aria-labelledby="package-ecosystem-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
        <div className="lg:pt-3">
          <Boxes className="size-7 text-primary" aria-hidden="true" />
          <h2
            id="package-ecosystem-title"
            className="mt-6 text-4xl leading-tight font-extrabold tracking-[-0.05em] sm:text-5xl"
          >
            One package in a wider toolkit.
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-7 text-muted-foreground">
            Explore five focused developer packages and the eleven-module address-bd data suite, all
            maintained under the same npm account.
          </p>
          <Button asChild variant="outline" className="mt-7">
            <a href="https://www.npmjs.com/~montasim" target="_blank" rel="noreferrer">
              View npm profile <ArrowUpRight />
            </a>
          </Button>
        </div>

        <div className="space-y-8">
          <div className="rounded-xl border bg-background p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-bold tracking-tight">Developer packages</h3>
              <span className="font-mono text-[10px] text-muted-foreground">5 packages</span>
            </div>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">
              Including content-types-lite, the package documented on this site.
            </p>
            <div className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {developerPackages.map((packageItem) => (
                <a
                  key={packageItem.name}
                  href={npmPackageUrl(packageItem.name)}
                  target="_blank"
                  rel="noreferrer"
                  className="group border-t py-5 transition-colors hover:text-primary"
                >
                  <span className="flex items-center justify-between gap-3 font-mono text-xs font-semibold">
                    {packageItem.name}
                    <ArrowUpRight
                      className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-2 block text-xs leading-5 text-muted-foreground">
                    {packageItem.description}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-primary/15 bg-primary/[0.035] p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                <Database className="size-4.5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold tracking-tight">The address-bd data suite</h3>
                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  Eleven focused modules for canonical locations and official Bangladesh datasets.
                </p>
              </div>
            </div>
            <div className="mt-7 grid gap-x-8 sm:grid-cols-2">
              {addressPackages.map(([name, description]) => (
                <a
                  key={name}
                  href={npmPackageUrl(name)}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 py-3 transition-colors hover:text-primary"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-mono text-[11px] font-semibold">
                      {name}
                    </span>
                    <span className="mt-1 block text-[11px] text-muted-foreground">
                      {description}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
