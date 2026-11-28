import { campaign } from "../config/site.js";
import { ui } from "../i18n/ui.js";

export const isValidWhatsapp = (n) => /^\d{8,15}$/.test(n);

/**
 * Mensagem já escrita, no idioma do visitante — o cliente só tem de tocar em Enviar.
 * Usa *negrito* do WhatsApp para os dados principais.
 * combo = "Crystal" | "Emerald" | "Diamond" | null (= precisa de ajuda para escolher)
 */
export function buildReservationMessage({ nome, combo, data, local }, expired, t) {
  const w = ui.whatsapp;
  const fill = (tpl) =>
    t(tpl)
      .replace("{combo}", combo || "")
      .replace("{pct}", campaign.desconto)
      .replace("{campaign}", `${campaign.name} ${campaign.year}`);

  const intro = expired
    ? fill(combo ? w.introExpired : w.introExpiredHelp)
    : fill(combo ? w.intro : w.introHelp);

  return [
    t(w.hello),
    "",
    intro,
    "",
    `• ${t(w.name)}: *${nome}*`,
    `• ${t(w.date)}: ${data ? `*${formatDate(data)}*` : t(w.tbd)}`,
    `• ${t(w.place)}: ${local ? `*${local}*` : t(w.tbd)}`,
    "",
    t(w.ask),
    t(w.thanks),
  ].join("\n");
}

export function whatsappUrl(number, text) {
  return "https://wa.me/" + number + "?text=" + encodeURIComponent(text);
}

/** 2026-12-20 → 20/12/2026 */
function formatDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
}
