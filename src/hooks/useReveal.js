import { useEffect } from "react";

/**
 * Animação de entrada ao fazer scroll (inspirada no fade-up da Limintso), sem bibliotecas.
 * Marca com `data-reveal` os elementos a animar; opcionalmente `style={{ "--i": n }}` para escalonar.
 * - Só esconde os elementos depois de o JavaScript arrancar (classe `js-reveal` na raiz),
 *   por isso o conteúdo nunca fica invisível se algo falhar.
 * - Respeita "reduzir movimento" do sistema (ver CSS).
 */
export function useReveal(rootId = "bn") {
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root || !("IntersectionObserver" in window)) return undefined;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target;
            el.classList.add("is-visible");
            io.unobserve(el);
            // Depois da entrada, remove o atraso escalonado (o hover fica imediato).
            const i = parseFloat(getComputedStyle(el).getPropertyValue("--i")) || 0;
            setTimeout(() => el.classList.add("reveal-done"), 700 + i * 90);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    root.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    root.classList.add("js-reveal");
    return () => io.disconnect();
  }, [rootId]);
}
