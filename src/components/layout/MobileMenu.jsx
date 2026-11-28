import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import LangSwitch from "../ui/LangSwitch.jsx";
import ScrollLink from "../ui/ScrollLink.jsx";

/**
 * Menu lateral do telemóvel (estilo CONSTEQ): painel branco que entra da esquerda,
 * com os links, o botão "Reservar" e as bandeiras de idioma.
 * Fecha com ✕, tocando fora, com Esc ou ao escolher um link.
 */
export default function MobileMenu({ open, onClose, nav, active }) {
  const { t } = useLang();
  const closeRef = useRef(null);
  const panelRef = useRef(null);

  // Bloqueia o scroll da página, foca o ✕ e trata o Esc / Tab enquanto está aberto
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const prevFocus = document.activeElement;
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll("a, button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  // Ecrã largo → fecha
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px)");
    const onChange = (e) => e.matches && onClose();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [onClose]);

  return createPortal(
    <div className={"mobile-menu" + (open ? " open" : "")} aria-hidden={!open}>
      <div className="mm-overlay" onClick={onClose} />
      <nav
        ref={panelRef}
        id="mobile-menu"
        className="mm-panel"
        aria-label="Menu"
        role="dialog"
        aria-modal="true"
        inert={open ? undefined : ""}
      >
        <button ref={closeRef} type="button" className="mm-close" onClick={onClose} aria-label={t(ui.nav.close)}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        <ul className="mm-links">
          {nav.map((n) => (
            <li key={n.id}>
              <ScrollLink to={n.id} onNavigate={onClose} className={active === n.id ? "active" : undefined}>
                {t(n.label)}
              </ScrollLink>
            </li>
          ))}
        </ul>

        <ScrollLink to="bn-reserva" onNavigate={onClose} className="btn btn-dark btn-sm mm-cta">
          {t(ui.nav.reserve)}
        </ScrollLink>

        <LangSwitch />
      </nav>
    </div>,
    document.body,
  );
}
