import type { ReactNode } from 'react';
import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router';

import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { siteConfig } from '@/data/site';
import styles from '@/styles.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: siteConfig.title },
      { name: 'description', content: siteConfig.description },
      { name: 'theme-color', content: '#315ee8' },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: siteConfig.name },
      { property: 'og:title', content: siteConfig.title },
      { property: 'og:description', content: siteConfig.description },
      { property: 'og:url', content: siteConfig.url },
      { property: 'og:image', content: `${siteConfig.url}/social-card.png` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      {
        property: 'og:image:alt',
        content: 'content-types-lite - HTTP content types, handled correctly',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: siteConfig.title },
      { name: 'twitter:description', content: siteConfig.description },
      { name: 'twitter:image', content: `${siteConfig.url}/social-card.png` },
    ],
    links: [
      { rel: 'stylesheet', href: styles },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'icon', href: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundPage,
});

function RootComponent() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: siteConfig.name,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Cross-platform',
    description: siteConfig.description,
    url: siteConfig.url,
    softwareVersion: siteConfig.version,
    license: 'https://opensource.org/licenses/MIT',
    codeRepository: siteConfig.repository,
  };

  return (
    <RootDocument>
      <a
        href="#main-content"
        className="fixed top-2 left-2 z-[100] -translate-y-20 rounded-md bg-foreground px-4 py-2 text-sm font-semibold text-background focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <Outlet />
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </RootDocument>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
        <script
          src="https://www.supportkori.com/widget.js"
          data-id="montasim"
          data-message="Support montasim"
          data-color="#FFDD00"
          data-position="right"
        />
      </body>
    </html>
  );
}

function NotFoundPage() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-5 text-center"
    >
      <p className="font-mono text-xs font-semibold tracking-widest text-primary">
        404 / NOT FOUND
      </p>
      <h1 className="mt-5 text-5xl font-extrabold tracking-tight">That route has no media type.</h1>
      <p className="mt-5 text-muted-foreground">The page may have moved or the URL is malformed.</p>
      <a href="/" className="mt-8 text-sm font-bold text-primary hover:underline">
        Return home →
      </a>
    </main>
  );
}
