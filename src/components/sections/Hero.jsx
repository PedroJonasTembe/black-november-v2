import { campaign, heroFacts } from "../../config/site.js";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import Deadline from "../ui/Deadline.jsx";
import RichText from "../ui/RichText.jsx";
import ScrollLink from "../ui/ScrollLink.jsx";

export default function Hero() {
  const { t } = useLang();
  return (
    <section className="hero" id="inicio">
      <div className="hero-bg" aria-hidden="true" />

      {/* Mockups inclinados (estilo Limïntso) — só em ecrãs largos */}
      <img className="hero-phone left" src="/images/convites/phone-crystal.webp" alt="" width="567" height="1157" aria-hidden="true" />
      <img className="hero-phone right" src="/images/convites/phone-emerald.webp" alt="" width="568" height="1161" aria-hidden="true" />

      <div className="container hero-inner">
        <p className="pill">
          <span className="pill-heart" aria-hidden="true">♥</span>
          {t(ui.hero.pill)}
        </p>

        <h1 className="wordmark">
          <span className="w-black">BLACK</span> <span className="w-november">NOVEMBER</span>
        </h1>

        <div className="offer">
          <span className="offer-year">{campaign.year}</span>
          <span className="offer-pct">
            {campaign.desconto}
            <small>%</small>
          </span>
          <span className="offer-text">{t(ui.hero.off)}</span>
        </div>

        <h2 className="hero-title">
          <RichText text={t(ui.hero.title)} />
        </h2>
        <p className="hero-copy">{t(ui.hero.copy)}</p>

        <div className="hero-actions">
          <ScrollLink className="btn btn-red" to="bn-combos">
            {t(ui.hero.ctaPrimary)} <span aria-hidden="true">↓</span>
          </ScrollLink>
          <ScrollLink className="btn btn-outline" to="bn-portfolio">
            {t(ui.hero.ctaSecondary)}
          </ScrollLink>
        </div>

        <ul className="facts">
          {heroFacts.map((f, i) => (
            <li key={i}>
              <strong>{t(f.value)}</strong>
              <span>{t(f.label)}</span>
            </li>
          ))}
        </ul>

        <Deadline />
      </div>
    </section>
  );
}
