import { documentationNavigation } from '@/data/api-reference';

export function DocsSidebar() {
  return (
    <aside className="hidden lg:block">
      <nav className="sticky top-24 space-y-8" aria-label="Documentation sections">
        {documentationNavigation.map((group) => (
          <div key={group.label}>
            <p className="mb-3 font-mono text-[9px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              {group.label}
            </p>
            <div className="flex flex-col">
              {group.items.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="border-l-2 border-transparent px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        ))}
        <div className="flex items-center gap-2 rounded-lg border bg-white p-3">
          <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,.12)]" />
          <div>
            <p className="text-[10px] font-bold">Stable release</p>
            <p className="mt-0.5 font-mono text-[8px] text-muted-foreground">Node.js 18.17+</p>
          </div>
        </div>
      </nav>
    </aside>
  );
}
