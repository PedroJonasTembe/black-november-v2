import { campaign } from "../../config/site.js";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import Deadline from "../ui/Deadline.jsx";
import PhoneFrame from "../ui/PhoneFrame.jsx";
import CountUp from "../ui/CountUp.jsx";
import ScrollLink from "../ui/ScrollLink.jsx";

export default function Hero() {
  const { t } = useLang();
  return (
    <section className="hero" id="inicio">
      <div className="hero-bg" aria-hidden="true" />

      {/* Mockups inclinados (estilo Limïntso) — só em ecrãs largos */}
      <div className="hero-phone left" aria-hidden="true">
        <PhoneFrame variant="tall">
          <img src="/images/convites/screen-crystal.webp" alt="" width="510" height="1109" />
        </PhoneFrame>
      </div>
      <div className="hero-phone right" aria-hidden="true">
        <PhoneFrame variant="tall">
          <img src="/images/convites/screen-emerald.webp" alt="" width="510" height="1109" />
        </PhoneFrame>
      </div>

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
            <CountUp to={campaign.desconto} />
            <small>%</small>
          </span>
          <span className="offer-text">{t(ui.hero.off)}</span>
        </div>

        <div className="hero-actions">
          <ScrollLink className="btn btn-red" to="bn-combos">
            {t(ui.hero.ctaPrimary)} <span aria-hidden="true">↓</span>
          </ScrollLink>
          <ScrollLink className="btn btn-outline" to="bn-portfolio">
            {t(ui.hero.ctaSecondary)}
          </ScrollLink>
        </div>

        <Deadline />
      </div>
    </section>
  );
}
