import { Link } from '@tanstack/react-router';
import { ExternalLink, Menu, X } from 'lucide-react';
import { useState } from 'react';

import { Logo } from '@/components/brand/logo';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/data/site';

const navigation = [
  { label: 'Docs', to: '/docs' },
  { label: 'Playground', to: '/playground' },
] as const;

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" aria-label="content-types-lite home" onClick={() => setIsOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: 'text-primary' }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={siteConfig.repository}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </nav>

        <div className="hidden md:block">
          <Button asChild size="sm">
            <Link to="/docs" hash="install">
              Install v{siteConfig.version}
            </Link>
          </Button>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {isOpen ? (
        <nav className="border-t bg-background px-5 py-4 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-lg px-3 py-3 text-sm font-semibold hover:bg-accent"
                activeProps={{ className: 'text-primary bg-accent' }}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={siteConfig.repository}
              className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold hover:bg-accent"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
