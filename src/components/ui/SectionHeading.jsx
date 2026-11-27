import { useLang } from "../../i18n/LanguageContext.jsx";
import RichText from "./RichText.jsx";

/** Cabeçalho de secção: etiqueta, título (com destaque) e traço vermelho, introdução. */
export default function SectionHeading({ eyebrow, title, intro, align = "center", children }) {
  const { t } = useLang();
  return (
    <div className={"section-head " + align} data-reveal>
      {eyebrow && <p className="eyebrow">{t(eyebrow)}</p>}
      <h2>
        <RichText text={t(title)} />
      </h2>
      <span className="title-bar" aria-hidden="true" />
      {intro && <p className="lead">{t(intro)}</p>}
      {children}
    </div>
  );
}
