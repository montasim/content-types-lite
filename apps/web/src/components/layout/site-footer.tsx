import { Link } from '@tanstack/react-router';

import { Logo } from '@/components/brand/logo';
import { siteConfig } from '@/data/site';

export function SiteFooter() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <Link to="/" aria-label="content-types-lite home">
          <Logo />
        </Link>
        <p className="text-xs text-muted-foreground">MIT licensed · Built for reliable HTTP.</p>
        <nav
          className="flex gap-6 text-xs font-semibold md:justify-self-end"
          aria-label="Footer navigation"
        >
          <Link to="/docs" className="hover:text-primary">
            Docs
          </Link>
          <a href={siteConfig.repository} className="hover:text-primary">
            GitHub
          </a>
          <a href={siteConfig.npm} className="hover:text-primary">
            npm
          </a>
        </nav>
      </div>
    </footer>
  );
}
