import { campaign, services, servicesIntro } from "../../config/site.js";
import { useLang } from "../../i18n/LanguageContext.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";

const ICONS = [
  // envelope/convite
  <svg key="a" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>,
  // câmara
  <svg key="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>,
  // coração / alianças
  <svg key="c" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>,
];

export default function Services() {
  const { t } = useLang();
  return (
    <section className="section services">
      <div className="container">
        <SectionHeading {...servicesIntro} />
        <div className="service-grid" data-reveal>
          {services.map((s, i) => (
            <article className="service" key={s.n}>
              <span className="service-n" aria-hidden="true">{s.n}</span>
              <span className="service-icon" aria-hidden="true">{ICONS[i % ICONS.length]}</span>
              <h3>{t(s.title)}</h3>
              <p>{t(s.text)}</p>
              <span className="service-foot">{campaign.name}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
