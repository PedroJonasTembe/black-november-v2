import { createContext, useContext, useMemo, useState } from "react";
import { campaign } from "../config/site.js";

const CampaignContext = createContext(null);
export const campaignEndMs = new Date(campaign.fim).getTime();

/**
 * Estado partilhado da campanha:
 *  - expired: a campanha terminou (muda botões, faixas e a mensagem do WhatsApp).
 *    O componente Countdown marca-o quando o relógio chega a zero; o relógio
 *    segundo-a-segundo vive só lá, para não re-renderizar a página toda.
 *  - selectedCombo: os botões "Quero o combo X" preenchem o formulário.
 */
export function CampaignProvider({ children }) {
  const [expired, setExpired] = useState(() => Date.now() >= campaignEndMs);
  const [selectedCombo, setSelectedCombo] = useState("");

  const value = useMemo(
    () => ({ expired, setExpired, selectedCombo, setSelectedCombo }),
    [expired, selectedCombo],
  );
  return <CampaignContext.Provider value={value}>{children}</CampaignContext.Provider>;
}

export function useCampaign() {
  const ctx = useContext(CampaignContext);
  if (!ctx) throw new Error("useCampaign deve ser usado dentro de <CampaignProvider>");
  return ctx;
}
