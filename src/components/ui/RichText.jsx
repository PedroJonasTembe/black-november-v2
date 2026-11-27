/**
 * Títulos com destaque:
 *   *palavras*   → em letra manuscrita vermelha (estilo Limïntso)
 *   ==palavra==  → caixa vermelha (estilo CONSTEQ)
 */
export default function RichText({ text }) {
  const parts = String(text).split(/(\*[^*]+\*|==[^=]+==)/g).filter(Boolean);
  return parts.map((p, i) => {
    if (p.startsWith("*") && p.endsWith("*")) return <em key={i} className="accent">{p.slice(1, -1)}</em>;
    if (p.startsWith("==") && p.endsWith("==")) return <mark key={i} className="hl">{p.slice(2, -2)}</mark>;
    return <span key={i}>{p}</span>;
  });
}
