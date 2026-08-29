import { Check, Copy, Terminal } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { packageManagers, type PackageManager } from '@/data/site';
import { useCopyToClipboard } from '@/lib/use-copy-to-clipboard';
import { cn } from '@/lib/utils';

interface InstallCommandProps {
  className?: string;
}

export function InstallCommand({ className }: InstallCommandProps) {
  const [selected, setSelected] = useState<PackageManager>(packageManagers[0]);
  const { copied, copy } = useCopyToClipboard();

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border bg-white shadow-[0_18px_55px_-30px_rgba(27,45,95,0.55)]',
        className
      )}
    >
      <div
        className="grid grid-cols-4 border-b bg-muted"
        role="tablist"
        aria-label="Package manager"
      >
        {packageManagers.map((manager) => (
          <button
            key={manager.id}
            type="button"
            role="tab"
            aria-selected={manager.id === selected.id}
            className={cn(
              'relative h-10 cursor-pointer font-mono text-xs leading-none font-semibold transition-colors',
              manager.id === selected.id
                ? 'bg-white text-primary after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-primary'
                : 'text-muted-foreground hover:text-foreground'
            )}
            onClick={() => setSelected(manager)}
          >
            {manager.label}
          </button>
        ))}
      </div>
      <div className="flex min-h-16 items-center gap-3 px-3 pl-4 sm:px-4">
        <Terminal className="size-4 shrink-0 text-primary" aria-hidden="true" />
        <code className="min-w-0 flex-1 overflow-x-auto py-4 font-mono text-xs leading-6 whitespace-nowrap">
          {selected.command}
        </code>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => void copy(selected.command)}
          aria-label={`Copy ${selected.label} install command`}
        >
          {copied ? <Check className="text-emerald-600" /> : <Copy />}
          <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
        </Button>
      </div>
    </div>
  );
}
