import { useState } from "react";
import { campaign, combos, steps, whatsapp } from "../../config/site.js";
import { useCampaign } from "../../context/CampaignContext.jsx";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import { buildReservationMessage, isValidWhatsapp, whatsappUrl } from "../../lib/whatsapp.js";
import Deadline from "../ui/Deadline.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";

const HELP = "help";

/** Formulário de pedido: valida, monta a mensagem e abre o WhatsApp (nada é guardado em servidor). */
export default function Reserve() {
  const { expired, selectedCombo, setSelectedCombo } = useCampaign();
  const { t } = useLang();
  const r = ui.reserve;
  const [status, setStatus] = useState(null); // { type: "ok" | "error", key }

  const onSubmit = (e) => {
    e.preventDefault();
    if (!isValidWhatsapp(whatsapp)) {
      setStatus({ type: "error", key: "noNumber" });
      return;
    }
    const f = new FormData(e.currentTarget);
    const combo = f.get("combo") === HELP ? t(r.help) : f.get("combo");
    const msg = buildReservationMessage(
      {
        nome: String(f.get("nome") || "").trim(),
        combo,
        data: f.get("data"),
        local: String(f.get("local") || "").trim(),
      },
      expired,
      t,
    );
    window.open(whatsappUrl(whatsapp, msg), "_blank", "noopener,noreferrer");
    setStatus({ type: "ok", key: "ok" });
  };

  return (
    <section className="section reserve" id="bn-reserva">
      <div className="container reserve-layout">
        <div className="reserve-info">
          <SectionHeading eyebrow={r.eyebrow} title={r.title} intro={r.intro} align="left" />
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={i} data-reveal style={{ "--i": i }}>
                <b>{i + 1}</b>
                <div>
                  <strong>{t(s.title)}</strong>
                  <span>{t(s.text)}</span>
                </div>
              </li>
            ))}
          </ol>
          <Deadline prefix={`${campaign.desconto}% ${t(r.discountUntil)}`} />
        </div>

        <form className="form-card" onSubmit={onSubmit} data-reveal>
          <div className="form-head">
            <p className="form-title">{t(r.formTitle)}</p>
            <p className="form-sub">{t(r.formSub)}</p>
          </div>
          <label>
            <span>
              {t(r.name)} <abbr title={t(r.required)}>*</abbr>
            </span>
            <input name="nome" required placeholder={t(r.namePh)} autoComplete="name" />
          </label>
          <div className="form-row">
            <label>
              <span>{t(r.date)}</span>
              <input name="data" type="date" />
            </label>
            <label>
              <span>{t(r.place)}</span>
              <input name="local" placeholder={t(r.placePh)} />
            </label>
          </div>
          <label>
            <span>
              {t(r.combo)} <abbr title={t(r.required)}>*</abbr>
            </span>
            <select name="combo" required value={selectedCombo} onChange={(e) => setSelectedCombo(e.target.value)}>
              <option value="">{t(r.comboPh)}</option>
              {combos.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id}
                </option>
              ))}
              <option value={HELP}>{t(r.help)}</option>
            </select>
          </label>
          <button className="btn btn-red btn-block" type="submit">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3z"
              />
            </svg>
            {t(r.submit)}
          </button>
          {status && (
            <p className={"status " + status.type} role="status">
              {t(r[status.key])}
            </p>
          )}
          <small className="form-note">{t(r.note)}</small>
        </form>
      </div>
    </section>
  );
}
