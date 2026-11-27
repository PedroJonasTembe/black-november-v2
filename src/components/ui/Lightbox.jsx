import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";

/**
 * Galeria em ecrã inteiro: setas, teclado (← → Esc), deslizar no telemóvel,
 * miniaturas, contador e pré-carregamento das fotos vizinhas. Sem bibliotecas.
 */
export default function Lightbox({ photos, start = 0, title, onClose }) {
  const { t } = useLang();
  const L = ui.slider;
  const [i, setI] = useState(start);
  const [loaded, setLoaded] = useState(false);
  const closeRef = useRef(null);
  const touch = useRef(null);
  const n = photos.length;

  const go = useCallback((d) => {
    setLoaded(false);
    setI((x) => (x + d + n) % n);
  }, [n]);

  // Teclado, bloqueio do scroll da página e foco no botão fechar
  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [go, onClose]);

  // Pré-carrega a foto seguinte e a anterior
  useEffect(() => {
    [1, -1].forEach((d) => {
      const img = new Image();
      img.src = photos[(i + d + n) % n].src;
    });
  }, [i, n, photos]);

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) onClose();
  };

  const root = document.body;
  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — ${t(L.gallery)}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="lb-top">
        <span className="lb-title">{title}</span>
        <span className="lb-count">
          {i + 1} / {n}
        </span>
        <button ref={closeRef} type="button" className="lb-close" onClick={onClose} aria-label={t(L.close)}>
          ✕
        </button>
      </div>

      <div className="lb-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {!loaded && <span className="lb-spinner" aria-hidden="true" />}
        <img
          key={photos[i].src}
          src={photos[i].src}
          alt={`${title} — ${t(L.photo)} ${i + 1} ${t(L.of)} ${n}`}
          className={loaded ? "is-loaded" : ""}
          onLoad={() => setLoaded(true)}
          draggable="false"
        />
        {n > 1 && (
          <>
            <button type="button" className="lb-nav prev" onClick={() => go(-1)} aria-label={t(L.prev)}>
              ‹
            </button>
            <button type="button" className="lb-nav next" onClick={() => go(1)} aria-label={t(L.next)}>
              ›
            </button>
          </>
        )}
      </div>

      {n > 1 && (
        <div className="lb-thumbs">
          {photos.map((p, k) => (
            <button
              key={p.src}
              type="button"
              className={k === i ? "active" : ""}
              onClick={() => {
                if (k !== i) {
                  setLoaded(false);
                  setI(k);
                }
              }}
              aria-label={`${t(L.photo)} ${k + 1}`}
              aria-current={k === i ? "true" : undefined}
            >
              <img src={p.thumb || p.src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
    </div>,
    root,
  );
}
