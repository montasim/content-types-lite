import { Check, CheckCircle2, Copy, Play, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  formatContentType,
  getContentGuards,
  matchesMediaType,
  parseContentType,
} from '@/lib/content-type';
import { useCopyToClipboard } from '@/lib/use-copy-to-clipboard';
import { cn } from '@/lib/utils';

type Mode = 'parse' | 'match' | 'format';

const modes: { id: Mode; label: string; description: string }[] = [
  {
    id: 'parse',
    label: 'Parse',
    description: 'Separate a header into its normalized type and parameters.',
  },
  {
    id: 'match',
    label: 'Match',
    description: 'Test a header against an exact or wildcard media range.',
  },
  {
    id: 'format',
    label: 'Format',
    description: 'Serialize a media type and parameter as a safe header value.',
  },
];

const examples = [
  'text/html; charset=utf-8',
  'application/problem+json; charset="utf-8"',
  'multipart/form-data; boundary=----client-boundary',
] as const;

export function ContentTypePlayground() {
  const [mode, setMode] = useState<Mode>('parse');
  const [header, setHeader] = useState<string>(examples[1]);
  const [pattern, setPattern] = useState('application/*+json');
  const [parameterName, setParameterName] = useState('charset');
  const [parameterValue, setParameterValue] = useState('utf-8');
  const { copied, copy } = useCopyToClipboard();

  const result = useMemo(() => {
    if (mode === 'parse') {
      const parsed = parseContentType(header);
      return parsed
        ? { ok: true, output: JSON.stringify(parsed, null, 2), guards: getContentGuards(header) }
        : { ok: false, output: 'Invalid Content-Type header', guards: [] };
    }
    if (mode === 'match') {
      const matches = matchesMediaType(header, pattern);
      return {
        ok: matches,
        output: matches
          ? 'The header matches this media range.'
          : 'The header does not match this media range.',
        guards: [],
      };
    }
    try {
      const parameters = parameterName.trim() ? { [parameterName.trim()]: parameterValue } : {};
      return { ok: true, output: formatContentType(header, parameters), guards: [] };
    } catch (error) {
      return {
        ok: false,
        output: error instanceof Error ? error.message : 'Unable to format this value',
        guards: [],
      };
    }
  }, [header, mode, parameterName, parameterValue, pattern]);

  const activeMode = modes.find((item) => item.id === mode) ?? modes[0]!;

  return (
    <Card className="min-w-0 overflow-hidden shadow-[0_28px_80px_-42px_rgba(26,43,91,.6)]">
      <div
        className="grid grid-cols-3 border-b bg-muted"
        role="tablist"
        aria-label="Playground utility"
      >
        {modes.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={mode === item.id}
            className={cn(
              'relative h-12 cursor-pointer text-xs font-bold transition-colors',
              mode === item.id
                ? 'bg-white text-primary after:absolute after:inset-x-6 after:bottom-0 after:h-0.5 after:bg-primary'
                : 'text-muted-foreground hover:text-foreground'
            )}
            onClick={() => setMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid min-w-0 lg:grid-cols-[1fr_1fr]">
        <div className="min-w-0 space-y-5 border-b p-5 sm:p-7 lg:border-r lg:border-b-0">
          <div>
            <h2 className="text-lg font-bold">{activeMode.label} a header</h2>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">{activeMode.description}</p>
          </div>

          <div>
            <label
              htmlFor="header"
              className="font-mono text-[9px] font-semibold tracking-wider text-muted-foreground uppercase"
            >
              {mode === 'format' ? 'Media type' : 'Content-Type header'}
            </label>
            <Input
              id="header"
              className="mt-2 h-12 font-mono text-xs"
              value={header}
              onChange={(event) => setHeader(event.target.value)}
              spellCheck={false}
            />
          </div>

          {mode === 'match' ? (
            <div>
              <label
                htmlFor="pattern"
                className="font-mono text-[9px] font-semibold tracking-wider text-muted-foreground uppercase"
              >
                Media range
              </label>
              <Input
                id="pattern"
                className="mt-2 h-12 font-mono text-xs"
                value={pattern}
                onChange={(event) => setPattern(event.target.value)}
                spellCheck={false}
              />
            </div>
          ) : null}

          {mode === 'format' ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="parameter-name"
                  className="font-mono text-[9px] font-semibold tracking-wider text-muted-foreground uppercase"
                >
                  Parameter name
                </label>
                <Input
                  id="parameter-name"
                  className="mt-2 font-mono text-xs"
                  value={parameterName}
                  onChange={(event) => setParameterName(event.target.value)}
                />
              </div>
              <div>
                <label
                  htmlFor="parameter-value"
                  className="font-mono text-[9px] font-semibold tracking-wider text-muted-foreground uppercase"
                >
                  Parameter value
                </label>
                <Input
                  id="parameter-value"
                  className="mt-2 font-mono text-xs"
                  value={parameterValue}
                  onChange={(event) => setParameterValue(event.target.value)}
                />
              </div>
            </div>
          ) : null}

          {mode === 'parse' ? (
            <div>
              <p className="font-mono text-[9px] font-semibold tracking-wider text-muted-foreground uppercase">
                Try an example
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {examples.map((example, index) => (
                  <Button
                    key={example}
                    type="button"
                    size="sm"
                    variant="outline"
                    className="font-mono text-[9px]"
                    onClick={() => setHeader(example)}
                  >
                    Example {index + 1}
                  </Button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Play className="size-3.5 fill-current text-primary" /> Results update as you type.
          </div>
        </div>

        <div className="flex min-h-96 min-w-0 flex-col bg-code p-5 text-slate-200 sm:p-7">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] tracking-[0.16em] text-slate-500">OUTPUT</span>
            <Badge
              className={
                result.ok
                  ? 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300'
                  : 'border-red-400/20 bg-red-400/10 text-red-300'
              }
            >
              {result.ok ? <CheckCircle2 /> : <XCircle />}
              {result.ok ? 'VALID' : 'NO RESULT'}
            </Badge>
          </div>
          <pre
            className={cn(
              'mt-8 max-w-full min-w-0 flex-1 overflow-x-auto font-mono text-xs leading-7 whitespace-pre-wrap',
              result.ok ? 'text-emerald-200' : 'text-red-300'
            )}
          >
            <code>{result.output}</code>
          </pre>
          {result.guards.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {result.guards.map((guard) => (
                <Badge key={guard} className="border-blue-400/20 bg-blue-400/10 text-blue-300">
                  {guard}
                </Badge>
              ))}
            </div>
          ) : null}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="mt-5 w-fit text-slate-400 hover:bg-white/10 hover:text-white"
            onClick={() => void copy(result.output)}
          >
            {copied ? <Check className="text-mint" /> : <Copy />}
            {copied ? 'Copied' : 'Copy output'}
          </Button>
        </div>
      </div>
    </Card>
  );
}
