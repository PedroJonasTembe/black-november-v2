import { ui } from "../i18n/ui.js";

export const isValidWhatsapp = (n) => /^\d{8,15}$/.test(n);

/** Monta a mensagem do pedido no idioma do visitante. */
export function buildReservationMessage({ nome, combo, data, local }, expired, t) {
  const w = ui.whatsapp;
  return [
    t(expired ? w.helloExpired : w.hello),
    `${t(w.name)}: ${nome}`,
    `${t(w.combo)}: ${combo}`,
    `${t(w.date)}: ${data ? formatDate(data) : t(w.tbd)}`,
    `${t(w.place)}: ${local || t(w.tbd)}`,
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
