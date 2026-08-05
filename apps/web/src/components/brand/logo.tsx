import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg
        aria-hidden="true"
        className="size-8 shrink-0"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="32" height="32" rx="8" fill="currentColor" className="text-primary" />
        <path d="M8 10.25h6.5v3H11v5.5h3.5v3H8v-11.5Z" fill="white" />
        <path d="m18.25 8.5 2.4 1.25-6.9 13.75-2.4-1.25L18.25 8.5Z" fill="#9FE5C7" />
        <path d="M18 10.25h7v3h-2v8.5h-3v-8.5h-2v-3Z" fill="white" />
      </svg>
      {showWordmark ? (
        <span className="text-[15px] font-extrabold tracking-[-0.035em]">content-types-lite</span>
      ) : null}
    </span>
  );
}
