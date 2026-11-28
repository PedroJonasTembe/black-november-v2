import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import PhoneFrame from "./PhoneFrame.jsx";

/** Cartão de Web-Convite: o ecrã do convite dentro da mesma moldura de telemóvel dos vídeos. */
export default function InviteMockup({ src, link, title }) {
  const { t } = useLang();
  const phone = (
    <PhoneFrame variant="tall">
      <img src={src} alt={title} width="510" height="1109" loading="lazy" decoding="async" />
    </PhoneFrame>
  );
  return (
    <div className="invite-stage">
      <span className="invite-glow" aria-hidden="true" />
      {link ? (
        <a className="invite-phone" href={link} target="_blank" rel="noopener noreferrer" aria-label={`${t(ui.portfolio.viewInvite)}: ${title}`}>
          {phone}
          <span className="invite-cta" aria-hidden="true">
            {t(ui.portfolio.viewInvite)} ↗
          </span>
        </a>
      ) : (
        <span className="invite-phone">{phone}</span>
      )}
    </div>
  );
}
