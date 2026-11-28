import { useState } from "react";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import Lightbox from "./Lightbox.jsx";

/**
 * Mosaico de fotos (estilo RSVP Limïntso).
 * Computador/tablet: a 1.ª foto grande à esquerda e as restantes empilhadas à direita.
 * Telemóvel: fotos umas por baixo das outras, com cantos arredondados.
 * Tocar numa foto abre a galeria em ecrã inteiro nessa foto.
 */
export default function PhotoMosaic({ photos, title }) {
  const { t } = useLang();
  const [open, setOpen] = useState(null);
  const shown = photos.slice(0, 5); // o mosaico mostra até 5; a galeria mostra todas

  if (!photos.length) return null;

  return (
    <>
      <div className={"photo-mosaic count-" + shown.length} data-reveal>
        {shown.map((p, i) => (
          <button
            key={p.src}
            type="button"
            className="mosaic-item"
            onClick={() => setOpen(i)}
            aria-label={`${title} — ${t(ui.slider.photo)} ${i + 1} ${t(ui.slider.of)} ${photos.length}`}
          >
            <img
              src={i === 0 ? p.src : p.thumb}
              width={p.width}
              height={p.height}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </button>
        ))}
      </div>
      {open !== null && <Lightbox photos={photos} start={open} title={title} onClose={() => setOpen(null)} />}
    </>
  );
}
