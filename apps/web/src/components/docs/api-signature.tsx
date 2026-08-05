interface ApiSignatureProps {
  signature: string;
  returns: string;
}

export function ApiSignature({ signature, returns }: ApiSignatureProps) {
  return (
    <div className="flex min-h-12 flex-col justify-center gap-2 rounded-lg border bg-secondary/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <code className="overflow-x-auto font-mono text-[10px] whitespace-nowrap text-primary">
        {signature}
      </code>
      <span className="font-mono text-[9px] whitespace-nowrap text-muted-foreground">
        → {returns}
      </span>
    </div>
  );
}
