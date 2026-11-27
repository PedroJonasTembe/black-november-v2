import { CampaignProvider } from "./context/CampaignContext.jsx";
import { LanguageProvider } from "./i18n/LanguageContext.jsx";
import { useReveal } from "./hooks/useReveal.js";
import Ticker from "./components/layout/Ticker.jsx";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import FloatingCta from "./components/layout/FloatingCta.jsx";
import Hero from "./components/sections/Hero.jsx";
import Countdown from "./components/sections/Countdown.jsx";
import Services from "./components/sections/Services.jsx";
import Packages from "./components/sections/Packages.jsx";
import Portfolio from "./components/sections/Portfolio.jsx";
import Faq from "./components/sections/Faq.jsx";
import Reserve from "./components/sections/Reserve.jsx";

function Page() {
  useReveal("bn");
  return (
    <div id="bn">
      <Ticker />
      <Header />
      <main>
        <Hero />
        <Countdown />
        <Services />
        <Packages />
        <Portfolio />
        <Faq />
        <Reserve />
      </main>
      <Footer />
      <FloatingCta />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <CampaignProvider>
        <Page />
      </CampaignProvider>
    </LanguageProvider>
  );
}
