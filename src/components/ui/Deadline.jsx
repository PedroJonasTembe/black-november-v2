import { campaign } from "../../config/site.js";
import { useCampaign } from "../../context/CampaignContext.jsx";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";

/** Etiqueta do prazo — muda para "Campanha encerrada" quando termina. */
export default function Deadline({ prefix }) {
  const { expired } = useCampaign();
  const { t } = useLang();
  return (
    <p className={"deadline" + (expired ? " ended" : "")}>
      <span className="deadline-dot" aria-hidden="true" />
      {expired ? `${t(ui.hero.ended)} ${campaign.validoAte}` : `${prefix ?? t(ui.hero.validUntil)} ${campaign.validoAte}`}
    </p>
  );
}
