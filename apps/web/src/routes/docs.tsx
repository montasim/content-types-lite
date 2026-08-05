import { Link, createFileRoute } from '@tanstack/react-router';
import { AlertTriangle, ArrowRight, Check, X } from 'lucide-react';

import { ApiSignature } from '@/components/docs/api-signature';
import { DocSection } from '@/components/docs/doc-section';
import { DocsSidebar } from '@/components/docs/docs-sidebar';
import { InstallCommand } from '@/components/home/install-command';
import { Badge } from '@/components/ui/badge';
import { CodeBlock } from '@/components/ui/code-block';
import { canonicalConstants, guardNames } from '@/data/api-reference';
import { siteConfig } from '@/data/site';

const quickStart = `import contentTypes, {
  JSON,
  formatContentType,
  isJsonLike,
  matchesMediaType,
  parseContentType,
} from 'content-types-lite'

JSON // 'application/json'
contentTypes.PDF // 'application/pdf'

formatContentType(JSON, { charset: 'utf-8' })
// 'application/json; charset=utf-8'`;

const formatExample = `import {
  formatContentType,
  normalizeContentType,
  withCharset,
} from 'content-types-lite/format'

withCharset('text/html')
// 'text/html; charset=utf-8'

formatContentType('text/plain', { title: 'hello world' })
// 'text/plain; title="hello world"'

normalizeContentType('Text/HTML; Charset="utf-8"')
// 'text/html; charset=utf-8'`;

const parseExample = `import {
  getMediaType,
  parseContentType,
} from 'content-types-lite/parse'

parseContentType('text/html; charset=utf-8')
// { type: 'text/html', parameters: { charset: 'utf-8' } }

getMediaType('Text/HTML; Charset=UTF-8')
// 'text/html'

parseContentType('invalid') // null`;

const matchExample = `import { matchesMediaType } from 'content-types-lite/match'

matchesMediaType('image/avif', 'image/*') // true
matchesMediaType(
  'application/problem+json',
  'application/*+json',
) // true`;

const guardExample = `import { isJsonLike, isTextual } from 'content-types-lite/guards'

isJsonLike('application/vnd.api+json') // true
isTextual('application/yaml') // true`;

export const Route = createFileRoute('/docs')({
  head: () => ({
    meta: [
      { title: 'Documentation - content-types-lite' },
      {
        name: 'description',
        content:
          'Install and use content-types-lite constants, parsers, formatters, matchers, and guards.',
      },
      { property: 'og:title', content: 'Documentation - content-types-lite' },
      { property: 'og:url', content: `${siteConfig.url}/docs` },
    ],
    links: [{ rel: 'canonical', href: `${siteConfig.url}/docs` }],
  }),
  component: DocsPage,
});

function DocsPage() {
  return (
    <main
      id="main-content"
      className="mx-auto grid max-w-7xl gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[12rem_minmax(0,48rem)] lg:justify-center lg:py-20 xl:grid-cols-[12rem_minmax(0,48rem)_9rem]"
    >
      <DocsSidebar />

      <article className="min-w-0">
        <header id="overview" className="scroll-mt-24 border-b pb-16 sm:pb-20">
          <p className="font-mono text-[10px] font-semibold tracking-[0.15em] text-primary uppercase">
            Documentation / v{siteConfig.version}
          </p>
          <h1 className="mt-7 text-5xl leading-[1] font-extrabold tracking-[-0.06em] text-balance sm:text-6xl">
            HTTP media types without the guesswork.
          </h1>
          <p className="mt-7 text-base leading-8 text-muted-foreground">
            content-types-lite provides a curated set of type-safe constants and focused utilities
            for working with{' '}
            <code className="rounded border bg-white px-1.5 py-0.5 font-mono text-[.8em] text-foreground">
              Content-Type
            </code>{' '}
            headers. It does not infer types from filenames or inspect file contents.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Badge variant="outline">Zero dependencies</Badge>
            <Badge variant="outline">ESM + CommonJS</Badge>
            <Badge variant="outline">Literal TypeScript types</Badge>
          </div>
        </header>

        <DocSection
          id="install"
          eyebrow="Installation"
          title="Install the package"
          description={
            <>
              Use your project’s package manager. Node.js 18.17 or newer is required when running in
              Node; modern browsers and bundlers can use the ESM build.
            </>
          }
        >
          <InstallCommand />
        </DocSection>

        <DocSection
          id="quick-start"
          eyebrow="Quick start"
          title="Start with a constant"
          description={
            <>
              Import constants and utilities from the package root for a compact, discoverable API.
            </>
          }
        >
          <CodeBlock code={quickStart} />
          <div className="mt-5 rounded-lg border bg-secondary/70 p-4 text-xs leading-6 text-muted-foreground">
            <strong className="block text-foreground">CommonJS is supported.</strong>
            <code className="mt-2 block overflow-x-auto font-mono text-[10px]">
              const {'{ JSON, withCharset }'} = require('content-types-lite')
            </code>
          </div>
        </DocSection>

        <DocSection
          id="constants"
          eyebrow="Reference"
          title="Constants & types"
          description={
            <>
              Named constants retain literal types. The frozen default export keeps existing 1.x
              access patterns intact.
            </>
          }
        >
          <div className="overflow-hidden rounded-lg border bg-white">
            <div className="grid grid-cols-[.75fr_1.25fr] bg-muted px-4 py-3 font-mono text-[8px] tracking-wider text-muted-foreground uppercase sm:grid-cols-[.75fr_1.45fr_.6fr]">
              <span>Constant</span>
              <span>Value</span>
              <span className="hidden sm:block">Status</span>
            </div>
            {canonicalConstants.map(([name, value]) => (
              <div
                key={name}
                className="grid min-h-13 grid-cols-[.75fr_1.25fr] items-center border-t px-4 py-3 sm:grid-cols-[.75fr_1.45fr_.6fr]"
              >
                <code className="font-mono text-[10px] text-primary">{name}</code>
                <code className="font-mono text-[10px] [overflow-wrap:anywhere]">{value}</code>
                <Badge variant="success" className="hidden w-fit sm:inline-flex">
                  Canonical
                </Badge>
              </div>
            ))}
          </div>
          <details className="mt-4 rounded-lg border bg-white p-4 text-xs">
            <summary className="cursor-pointer font-bold">
              Legacy aliases for interoperability
            </summary>
            <p className="mt-4 font-mono text-[10px] leading-7 text-muted-foreground">
              YAML_LEGACY → application/x-yaml
              <br />
              MSGPACK_LEGACY → application/x-msgpack
              <br />
              PROTOBUF_LEGACY → application/x-protobuf
              <br />
              NDJSON → application/x-ndjson
            </p>
          </details>
        </DocSection>

        <DocSection
          id="formatting"
          eyebrow="Format"
          title="Format header values safely"
          description={
            <>
              Formatting normalizes names, quotes values when necessary, and rejects malformed
              values or control characters.
            </>
          }
        >
          <ApiSignature signature="formatContentType(mediaType, parameters?)" returns="string" />
          <CodeBlock code={formatExample} className="mt-5" />
        </DocSection>

        <DocSection
          id="parsing"
          eyebrow="Parse"
          title="Parse strictly"
          description={
            <>
              <code>parseContentType</code> returns a normalized, immutable result. Duplicate
              parameters, malformed quoted strings, and invalid media types return <code>null</code>
              .
            </>
          }
        >
          <div className="grid gap-2 sm:grid-cols-2">
            <ApiSignature signature="parseContentType(input)" returns="object | null" />
            <ApiSignature signature="getMediaType(input)" returns="string | null" />
          </div>
          <CodeBlock code={parseExample} className="mt-5" />
        </DocSection>

        <DocSection
          id="matching"
          eyebrow="Match"
          title="Match exact types and ranges"
          description={
            <>
              Match a header against an exact value, a wildcard media range, or a structured-suffix
              wildcard.
            </>
          }
        >
          <ApiSignature signature="matchesMediaType(input, pattern)" returns="boolean" />
          <CodeBlock code={matchExample} className="mt-5" />
        </DocSection>

        <DocSection
          id="guards"
          eyebrow="Guards"
          title="Ask useful questions"
          description={
            <>
              Use focused guards instead of repeating parsing and subtype logic throughout your
              application.
            </>
          }
        >
          <div className="flex flex-wrap gap-2">
            {guardNames.map((guard) => (
              <Badge key={guard} variant="outline">
                {guard}
              </Badge>
            ))}
          </div>
          <CodeBlock code={guardExample} className="mt-5" />
        </DocSection>

        <DocSection id="multipart" eyebrow="Guide" title="Multipart form data">
          <div className="rounded-lg border border-amber-300 bg-amber-50 p-5 text-amber-950">
            <div className="flex items-center gap-2 font-bold">
              <AlertTriangle className="size-4" /> Let the browser set the header
            </div>
            <p className="mt-3 text-xs leading-6">
              When sending a <code className="font-mono">FormData</code> body, do not manually set{' '}
              <code className="font-mono">Content-Type: multipart/form-data</code>. fetch or
              XMLHttpRequest must generate the boundary so it matches the encoded body.
            </p>
          </div>
          <p className="mt-6 text-sm leading-7 text-muted-foreground">
            The constant is intended for parsing, server-side generation where a boundary is
            supplied separately, and integrations that explicitly require the bare media type.
          </p>
        </DocSection>

        <DocSection
          id="scope"
          eyebrow="Scope"
          title="What this package does not do"
          description={
            <>
              This is deliberately not a comprehensive extension database or file-signature
              detector. It focuses on common HTTP values and correct header handling.
            </>
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border bg-white p-5">
              <Check className="size-5 text-emerald-600" />
              <strong className="mt-4 block text-sm">Use it for</strong>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                Constants, header parsing, formatting, matching, and validation.
              </p>
            </div>
            <div className="rounded-lg border bg-white p-5">
              <X className="size-5 text-destructive" />
              <strong className="mt-4 block text-sm">Use another tool for</strong>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                Filename inference, exhaustive MIME databases, and file-content inspection.
              </p>
            </div>
          </div>
        </DocSection>

        <Link
          to="/playground"
          className="mt-10 flex items-center justify-between rounded-xl border bg-primary/5 p-6 transition-colors hover:border-primary/40"
        >
          <span>
            <span className="font-mono text-[9px] tracking-wider text-muted-foreground">
              NEXT STEP
            </span>
            <strong className="mt-2 block text-primary">Try the interactive parser</strong>
          </span>
          <ArrowRight className="text-primary" />
        </Link>
      </article>

      <aside className="hidden xl:block">
        <div className="sticky top-24">
          <p className="font-mono text-[9px] tracking-[0.14em] text-muted-foreground uppercase">
            On this page
          </p>
          <nav className="mt-4 flex flex-col gap-3" aria-label="On this page">
            {[
              'install',
              'quick-start',
              'constants',
              'formatting',
              'parsing',
              'matching',
              'guards',
              'multipart',
            ].map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-[10px] text-muted-foreground capitalize hover:text-primary"
              >
                {id.replace('-', ' ')}
              </a>
            ))}
          </nav>
        </div>
      </aside>
    </main>
  );
}
