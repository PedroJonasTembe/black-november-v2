import { campaign } from "../../config/site.js";
import { useCampaign } from "../../context/CampaignContext.jsx";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import { comboPricing, formatMT } from "../../lib/money.js";
import ScrollLink from "../ui/ScrollLink.jsx";

export default function PlanCard({ combo, index = 0 }) {
  const { expired, setSelectedCombo } = useCampaign();
  const { t } = useLang();
  const p = comboPricing(combo, campaign.desconto);
  const u = ui.packages;
  const cta = expired
    ? `${t(u.ask)} ${combo.id}`
    : [t(u.want), combo.id, t(u.wantSuffix)].filter(Boolean).join(" ");

  return (
    <article className={"plan" + (combo.featured ? " featured" : "")} data-reveal style={{ "--i": index }}>
      <header className="plan-head">
        <span className="plan-label">{t(combo.label)}</span>
        <h3>{t(combo.title)}</h3>
      </header>

      <div className="plan-price">
        <s className="plan-old">
          <span className="sr-only">{t(u.oldPrice)}: </span>
          {formatMT(p.total)} MT
        </s>
        <p className="plan-final">
          {formatMT(p.final)}
          <small>MT</small>
        </p>
        <p className="plan-save">
          <span>−{campaign.desconto}%</span> {t(u.save)} {formatMT(p.saving)} MT
        </p>
      </div>

      <p className="plan-included">{t(u.included)}</p>
      <ul className="plan-items">
        {combo.items.map((item, k) => (
          <li key={k}>
            <i className="tick" aria-hidden="true">
              <svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </i>
            <span className="plan-item-text">{t(item.text)}</span>
            <span className="plan-item-price">{formatMT(item.price, 0)} MT</span>
          </li>
        ))}
      </ul>

      <ScrollLink
        className={"btn btn-block " + (combo.featured ? "btn-red" : "btn-dark")}
        to="bn-reserva"
        onNavigate={() => setSelectedCombo(combo.id)}
      >
        {cta}
      </ScrollLink>
    </article>
  );
}
