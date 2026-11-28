/**
 * Moldura de telemóvel única para todos os mockups do site
 * (vídeos Save the Date, Web-Convites e telemóveis do topo).
 *   variant="video" → ecrã 9:16 (vídeos)
 *   variant="tall"  → ecrã de telemóvel moderno (~9:19.5) para capturas de sites
 * O reflexo de luz desliza pelo ecrã ao passar o rato.
 */
export default function PhoneFrame({ variant = "tall", className = "", style, children }) {
  return (
    <div className={`phone-frame ${variant} ${className}`} style={style}>
      <span className="phone-btn left" aria-hidden="true" />
      <span className="phone-btn right" aria-hidden="true" />
      <span className="phone-notch" aria-hidden="true" />
      <div className="phone-screen">
        {children}
        <span className="phone-glare" aria-hidden="true" />
      </div>
    </div>
  );
}
