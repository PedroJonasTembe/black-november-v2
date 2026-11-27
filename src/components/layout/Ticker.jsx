import { campaign } from "../../config/site.js";

const WORDS = ["BLACK FRIDAY", campaign.name.toUpperCase(), `${campaign.desconto}% OFF`];

/** Faixa animada no topo (fina e preta: a única faixa escura do topo). */
export default function Ticker() {
  const row = Array.from({ length: 8 }, (_, k) =>
    WORDS.map((w, i) => (
      <span key={`${k}-${i}`}>
        {w}
        <i aria-hidden="true">✦</i>
      </span>
    )),
  );
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {row}
        {row}
      </div>
    </div>
  );
}
