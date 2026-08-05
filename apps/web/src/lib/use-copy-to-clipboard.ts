import { useEffect, useRef, useState } from 'react';

export function useCopyToClipboard(resetAfter = 1800) {
  const [copied, setCopied] = useState(false);
  const timeoutReference = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeoutReference.current) clearTimeout(timeoutReference.current);
    },
    []
  );

  async function copy(value: string) {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    if (timeoutReference.current) clearTimeout(timeoutReference.current);
    timeoutReference.current = setTimeout(() => setCopied(false), resetAfter);
  }

  return { copied, copy };
}
