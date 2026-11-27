/** Formata meticais como no site original: 49.997,00 (ponto nos milhares, vírgula decimal). */
export function formatMT(value, decimals = 2) {
  const [int, dec] = Math.abs(value).toFixed(decimals).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (value < 0 ? "-" : "") + grouped + (dec ? "," + dec : "");
}

/** Calcula preço original, promocional e poupança de um combo. Trabalha em cêntimos para evitar erros de arredondamento. */
export function comboPricing(combo, discountPct) {
  const totalCents = combo.items.reduce((sum, i) => sum + Math.round(i.price * 100), 0);
  const savingCents = Math.round((totalCents * discountPct) / 100);
  return {
    total: totalCents / 100,
    saving: savingCents / 100,
    final: (totalCents - savingCents) / 100,
  };
}
