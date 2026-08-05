import { Check, Copy } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useCopyToClipboard } from '@/lib/use-copy-to-clipboard';
import { cn } from '@/lib/utils';

interface CodeBlockProps {
  code: string;
  label?: string;
  className?: string;
}

export function CodeBlock({ code, label = 'TypeScript', className }: CodeBlockProps) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-white/10 bg-code shadow-xl',
        className
      )}
    >
      <div className="flex h-11 items-center justify-between border-b border-white/10 px-4 font-mono text-[10px] text-muted-foreground">
        <span>{label}</span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-slate-400 hover:bg-white/10 hover:text-white"
          onClick={() => void copy(code)}
        >
          {copied ? <Check className="text-mint" /> : <Copy />}
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
      <pre className="overflow-x-auto p-5 text-[11px] leading-7 text-slate-200 sm:p-6 sm:text-xs">
        <code>{code}</code>
      </pre>
    </div>
  );
}
