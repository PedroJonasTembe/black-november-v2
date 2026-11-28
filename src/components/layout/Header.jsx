import { useCallback, useEffect, useRef, useState } from "react";
import { brand } from "../../config/site.js";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import { useActiveSection } from "../../hooks/useActiveSection.js";
import { useScrollProgress } from "../../hooks/useScrollProgress.js";
import { scrollToId } from "../../lib/scroll.js";
import LangSwitch from "../ui/LangSwitch.jsx";
import MobileMenu from "./MobileMenu.jsx";
import ScrollLink from "../ui/ScrollLink.jsx";

const NAV = [
  { id: "bn-combos", label: ui.nav.combos },
  { id: "bn-portfolio", label: ui.nav.portfolio },
  { id: "bn-faq", label: ui.nav.faq },
];
const OBSERVED = ["inicio", ...NAV.map((n) => n.id), "bn-reserva"];

/** Header minimalista (estilo CONSTEQ): logótipo, 3 links, idioma e um único botão de acção. */
export default function Header() {
  const { t } = useLang();
  const barRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const active = useActiveSection(OBSERVED);
  useScrollProgress(barRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={"site-header" + (scrolled ? " scrolled" : "")}>
      <div className="container header-bar">
        <a
          className="logo"
          href="#inicio"
          aria-label={t(ui.nav.home)}
          onClick={(e) => {
            e.preventDefault();
            scrollToId("top");
          }}
        >
          <img src={brand.logo} alt={brand.logoAlt} width="973" height="138" />
        </a>

        <nav className="main-nav" aria-label="Menu">
          {NAV.map((n) => (
            <ScrollLink
              key={n.id}
              to={n.id}
              className={active === n.id ? "active" : undefined}
              aria-current={active === n.id ? "true" : undefined}
            >
              {t(n.label)}
            </ScrollLink>
          ))}
        </nav>

        <div className="header-actions">
          <LangSwitch />
          <ScrollLink to="bn-reserva" className="btn btn-dark btn-sm">
            {t(ui.nav.reserve)}
          </ScrollLink>
        </div>

        {/* Telemóvel/tablet: só o ícone ☰, o resto fica no menu lateral */}
        <button
          type="button"
          className="burger"
          onClick={() => setMenuOpen(true)}
          aria-label={t(ui.nav.open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <span className="header-progress" ref={barRef} aria-hidden="true" />
      <MobileMenu open={menuOpen} onClose={closeMenu} nav={NAV} active={active} />
    </header>
  );
}
