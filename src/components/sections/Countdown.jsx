import { useEffect } from "react";
import { campaignEndMs, useCampaign } from "../../context/CampaignContext.jsx";
import { useCountdown } from "../../hooks/useCountdown.js";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";

const UNITS = ["d", "h", "m", "s"];

/** Banda escura arredondada com o contador (estilo da banda de números da CONSTEQ). */
export default function Countdown() {
  const time = useCountdown(campaignEndMs);
  const { expired, setExpired } = useCampaign();
  const { t } = useLang();
  const c = ui.countdown;

  useEffect(() => {
    if (time.expired && !expired) setExpired(true);
  }, [time.expired, expired, setExpired]);

  return (
    <div className="countdown-zone">
      <div className="container countdown-wrap">
      <div className="countdown" data-reveal>
        <div className="countdown-text">
          <strong>{t(time.expired ? c.ended : c.label)}</strong>
          <span>{t(time.expired ? c.endedSub : c.sub)}</span>
        </div>
        <div className="clock" role="timer" aria-label={t(c.label)}>
          {UNITS.map((k) => (
            <div key={k} className="clock-cell">
              <b>{String(time[k]).padStart(2, "0")}</b>
              <small>{t(c[k])}</small>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
