import { useEffect, useRef, useState } from "react";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";

const PLAY_EVENT = "bn:story-play"; // só um vídeo toca de cada vez

/**
 * Vídeo vertical Save the Date dentro de uma moldura de telemóvel (mockup estilo Limïntso).
 * Carrega só quando o visitante toca (preload="none"); pausa ao sair do ecrã.
 */
export default function StoryVideo({ src, poster, title }) {
  const { t } = useLang();
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const onOther = (e) => {
      if (e.detail !== ref.current) ref.current?.pause();
    };
    window.addEventListener(PLAY_EVENT, onOther);
    return () => window.removeEventListener(PLAY_EVENT, onOther);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && !el.paused && el.pause(), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="phone-frame">
      <span className="phone-notch" aria-hidden="true" />
      <div className="phone-screen">
        <video
          ref={ref}
          src={src}
          poster={poster}
          preload="none"
          playsInline
          controls={started}
          aria-label={title}
          onPlay={() => window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: ref.current }))}
        />
        {!started && (
          <button
            type="button"
            className="play-btn"
            aria-label={`${t(ui.portfolio.play)} ${title}`}
            onClick={() => {
              setStarted(true);
              ref.current?.play().catch(() => {});
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
          </button>
        )}
      </div>
    </div>
  );
}
