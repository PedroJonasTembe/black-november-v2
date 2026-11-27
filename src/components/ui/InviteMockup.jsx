import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";

/** Cartão de Web-Convite: telemóvel recortado sobre fundo suave; abre o convite real. */
export default function InviteMockup({ src, link, title }) {
  const { t } = useLang();
  const img = <img src={src} alt={title} width="567" height="1157" loading="lazy" decoding="async" />;
  return (
    <div className="invite-stage">
      <span className="invite-glow" aria-hidden="true" />
      {link ? (
        <a className="invite-phone" href={link} target="_blank" rel="noopener noreferrer" aria-label={`${t(ui.portfolio.viewInvite)}: ${title}`}>
          {img}
          <span className="invite-cta" aria-hidden="true">
            {t(ui.portfolio.viewInvite)} ↗
          </span>
        </a>
      ) : (
        <span className="invite-phone">{img}</span>
      )}
    </div>
  );
}
