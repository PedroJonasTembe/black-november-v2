import { combos, packagesIntro } from "../../config/site.js";
import { useLang } from "../../i18n/LanguageContext.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import PlanCard from "./PlanCard.jsx";

export default function Packages() {
  const { t } = useLang();
  return (
    <section className="section packages" id="bn-combos">
      <div className="container">
        <SectionHeading eyebrow={packagesIntro.eyebrow} title={packagesIntro.title} intro={packagesIntro.intro} />
        <div className="plans">
          {combos.map((c, i) => (
            <PlanCard key={c.id} combo={c} index={i} />
          ))}
        </div>
        <p className="note">{t(packagesIntro.note)}</p>
      </div>
    </section>
  );
}
