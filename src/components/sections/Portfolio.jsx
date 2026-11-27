import { portfolio } from "../../config/site.js";
import PortfolioSection from "./PortfolioSection.jsx";

export default function Portfolio() {
  return (
    <div id="bn-portfolio">
      {portfolio.map((s, i) => (
        <PortfolioSection key={s.id} section={s} alt={i % 2 === 1} />
      ))}
    </div>
  );
}
