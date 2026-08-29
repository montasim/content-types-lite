import { Badge } from '@/components/ui/badge';

export function HeaderWorkbench() {
  return (
    <div className="relative mx-auto w-full max-w-xl lg:mx-0">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-code text-slate-200 shadow-[0_32px_80px_-28px_rgba(17,27,58,0.65)] after:absolute after:inset-y-6 after:-right-px after:w-px after:bg-gradient-to-b after:from-transparent after:via-blue-400 after:to-transparent">
        <div className="flex h-12 items-center justify-between border-b border-white/10 px-4 font-mono text-xs leading-4 text-slate-400">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-1.5 rounded-full bg-slate-600" />
            <span className="size-1.5 rounded-full bg-slate-600" />
            <span className="size-1.5 rounded-full bg-slate-600" />
          </div>
          <span>response.headers</span>
          <Badge className="border-emerald-400/20 bg-emerald-400/10 text-emerald-300">VALID</Badge>
        </div>

        <div className="p-5 sm:p-7">
          <p className="font-mono text-xs leading-4 tracking-[0.12em] text-slate-400">RAW HEADER</p>
          <div className="mt-4 flex flex-wrap items-center gap-y-2 font-mono text-xs leading-6 sm:text-sm">
            <span className="rounded-l-md bg-blue-500/15 px-2.5 py-1.5 text-blue-300">
              application/problem+json
            </span>
            <span className="bg-violet-400/10 px-2.5 py-1.5 text-violet-300">;</span>
            <span className="rounded-r-md bg-emerald-400/10 px-2.5 py-1.5 text-emerald-300">
              charset=&quot;utf-8&quot;
            </span>
          </div>
        </div>

        <div className="m-4 mt-0 rounded-xl border border-white/10 bg-code-raised p-5 sm:m-5 sm:mt-0">
          <div className="grid gap-5 sm:grid-cols-[1.25fr_1fr]">
            <div>
              <p className="font-mono text-xs leading-4 tracking-[0.12em] text-slate-400">
                MEDIA TYPE
              </p>
              <code className="mt-2 block text-xs leading-5 text-blue-300">
                application/problem+json
              </code>
            </div>
            <div>
              <p className="font-mono text-xs leading-4 tracking-[0.12em] text-slate-400">
                PARAMETERS
              </p>
              <code className="mt-2 block text-xs leading-5 text-emerald-300">charset: utf-8</code>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
            <Badge className="border-blue-400/20 bg-blue-400/10 text-blue-300">JSON-like</Badge>
            <Badge className="border-blue-400/20 bg-blue-400/10 text-blue-300">Textual</Badge>
            <span className="ml-auto self-center font-mono text-xs leading-4 text-emerald-300">
              parsed safely
            </span>
          </div>
        </div>
      </div>
      <div
        className="absolute -right-4 -bottom-4 -z-10 size-full rounded-2xl border border-primary/10 bg-primary/8"
        aria-hidden="true"
      />
    </div>
  );
}
