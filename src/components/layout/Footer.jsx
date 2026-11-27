import { brand, campaign } from "../../config/site.js";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import ScrollLink from "../ui/ScrollLink.jsx";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={brand.logo} alt={brand.logoAlt} width="973" height="138" loading="lazy" decoding="async" />
          <p>{t(ui.footer.tagline)}</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <ScrollLink to="bn-combos">{t(ui.nav.combos)}</ScrollLink>
          <ScrollLink to="bn-portfolio">{t(ui.nav.portfolio)}</ScrollLink>
          <ScrollLink to="bn-faq">{t(ui.nav.faq)}</ScrollLink>
          <ScrollLink to="bn-reserva">{t(ui.nav.reserve)}</ScrollLink>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>
          © {campaign.year} {brand.footerLine} · {t(brand.country)}
        </span>
        <span>{t(ui.footer.rights)}</span>
      </div>
    </footer>
  );
}
