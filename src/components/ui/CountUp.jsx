import { useEffect, useState } from "react";

/** Número que conta de 0 até ao valor final quando a página abre (animação do 20%). */
export default function CountUp({ to, duration = 1100, delay = 350 }) {
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [n, setN] = useState(reduced ? to : 0);

  useEffect(() => {
    if (reduced) return undefined;
    let raf = 0;
    let start = 0;
    const tick = (ts) => {
      if (!start) start = ts;
      const p = Math.min(1, (ts - start) / duration);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    const t = setTimeout(() => (raf = requestAnimationFrame(tick)), delay);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [to, duration, delay, reduced]);

  return <span className="countup">{n}</span>;
}
