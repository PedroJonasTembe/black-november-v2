import { useEffect, useState } from "react";

function split(diff) {
  const s = Math.floor(diff / 1000);
  return {
    d: Math.floor(s / 86400),
    h: Math.floor(s / 3600) % 24,
    m: Math.floor(s / 60) % 60,
    s: s % 60,
  };
}

/** Contagem decrescente até `endMs`. Pára sozinha quando chega a zero. */
export function useCountdown(endMs) {
  const [diff, setDiff] = useState(() => Math.max(0, endMs - Date.now()));

  useEffect(() => {
    if (diff === 0) return undefined;
    const id = setInterval(() => {
      const next = Math.max(0, endMs - Date.now());
      setDiff(next);
      if (next === 0) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endMs]);

  return { ...split(diff), expired: diff === 0 };
}
