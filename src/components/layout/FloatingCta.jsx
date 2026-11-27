import { useEffect, useState } from "react";
import { useCampaign } from "../../context/CampaignContext.jsx";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import { scrollToId } from "../../lib/scroll.js";
import ScrollLink from "../ui/ScrollLink.jsx";

/**
 * Botão flutuante "Reservar com 20%" (estilo do botão "Precificação" da Limïntso)
 * + voltar ao topo (preto com base vermelha, estilo CONSTEQ).
 * Aparece depois do topo e esconde-se quando o formulário está visível.
 */
export default function FloatingCta() {
  const { expired } = useCampaign();
  const { t } = useLang();
  const [show, setShow] = useState(false);
  const [atForm, setAtForm] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = document.getElementById("bn-reserva");
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setAtForm(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={"floating" + (show ? " show" : "")}>
      <ScrollLink to="bn-reserva" className={"float-cta" + (atForm ? " hide" : "")} tabIndex={show && !atForm ? 0 : -1}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" />
          <circle cx="7.5" cy="7.5" r="1.5" />
        </svg>
        {t(expired ? ui.floating.ctaExpired : ui.floating.cta)}
      </ScrollLink>
      <button
        type="button"
        className="to-top"
        onClick={() => scrollToId("top")}
        aria-label={t(ui.floating.top)}
        tabIndex={show ? 0 : -1}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
