import { faq } from "../../config/site.js";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import SectionHeading from "../ui/SectionHeading.jsx";

export default function Faq() {
  const { t } = useLang();
  return (
    <section className="section faq" id="bn-faq">
      <div className="container faq-layout">
        <SectionHeading eyebrow={ui.faq.eyebrow} title={ui.faq.title} intro={ui.faq.intro} align="left" />
        <div className="faq-list">
          {faq.map((f, i) => (
            <details key={i} data-reveal style={{ "--i": i }}>
              <summary>
                <span>{t(f.q)}</span>
                <i className="faq-icon" aria-hidden="true" />
              </summary>
              <p>{t(f.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
