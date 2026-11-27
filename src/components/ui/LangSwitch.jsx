import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import { FlagGB, FlagMZ } from "./Flags.jsx";

/** Troca de idioma PT / EN — traduz o site inteiro (estilo CONSTEQ). */
export default function LangSwitch() {
  const { lang, setLang, t } = useLang();
  const opts = [
    { id: "pt", Flag: FlagMZ, label: t(ui.nav.langPt), short: "PT" },
    { id: "en", Flag: FlagGB, label: t(ui.nav.langEn), short: "EN" },
  ];
  return (
    <div className="lang" role="group" aria-label={t(ui.nav.language)}>
      {opts.map(({ id, Flag, label, short }) => (
        <button
          key={id}
          type="button"
          className={"lang-btn" + (lang === id ? " active" : "")}
          onClick={() => setLang(id)}
          aria-pressed={lang === id}
          title={label}
        >
          <Flag />
          <span className="sr-only">{label}</span>
          <span className="lang-code" aria-hidden="true">
            {short}
          </span>
        </button>
      ))}
    </div>
  );
}
