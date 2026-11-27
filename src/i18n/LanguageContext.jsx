import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/* ==========================================================================
   Idiomas do site (PT / EN).
   Todos os textos são objectos { pt: "...", en: "..." }; o helper t() escolhe
   o idioma activo. A escolha fica guardada no browser do visitante.
   ========================================================================== */

export const LANGS = ["pt", "en"];
const STORAGE_KEY = "bn-lang";

const LanguageContext = createContext(null);

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    /* browser sem localStorage */
  }
  return "pt";
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  const setLang = useCallback((l) => {
    if (!LANGS.includes(l)) return;
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignora */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt" : "en";
  }, [lang]);

  /** t({pt, en}) → texto no idioma activo; strings simples passam tal como estão. */
  const t = useCallback(
    (value) => {
      if (value == null) return "";
      if (typeof value === "string" || typeof value === "number") return value;
      return value[lang] ?? value.pt ?? "";
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang deve ser usado dentro de <LanguageProvider>");
  return ctx;
}
