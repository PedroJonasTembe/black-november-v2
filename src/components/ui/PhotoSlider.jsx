import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import Lightbox from "./Lightbox.jsx";

const INTERVAL = 4500; // ms entre fotos
const HOLD_AFTER_INTERACTION = 9000; // pausa depois de o visitante mexer no slider

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Slider automático de fotos para os cartões do portefólio.
 * - Troca sozinho a cada 4,5 s com transição em fade; barra de progresso discreta.
 * - Setas, pontos, deslizar no telemóvel e teclado (← →) quando focado.
 * - Pausa ao passar o rato/focar, depois de uma interacção e no botão ❚❚.
 * - Só anima quando está visível no ecrã e o separador está activo.
 * - Carrega apenas a foto actual e as vizinhas; as restantes só quando forem precisas.
 * - Fotos horizontais num cartão vertical aparecem inteiras sobre fundo desfocado (sem cortes).
 * - Tocar na foto abre a galeria em ecrã inteiro nessa mesma foto.
 */
export default function PhotoSlider({ photos, title, index = 0 }) {
  const { t } = useLang();
  const L = ui.slider;
  const n = photos.length;
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [holdUntil, setHoldUntil] = useState(0);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [seen, setSeen] = useState(() => new Set([0]));
  const [lightbox, setLightbox] = useState(false);
  const [tick, setTick] = useState(0); // força nova contagem após a pausa
  const [firstRun, setFirstRun] = useState(true);
  const rootRef = useRef(null);
  const touch = useRef(null);
  const swiped = useRef(false);
  const reduced = useRef(reducedMotion());

  const playing =
    n > 1 && !reduced.current && inView && visible && !hover && !userPaused && !lightbox && Date.now() >= holdUntil;

  const goTo = useCallback(
    (next, manual = true) => {
      const k = (next + n) % n;
      setI(k);
      setFirstRun(false);
      setSeen((s) => (s.has(k) ? s : new Set(s).add(k)));
      if (manual) setHoldUntil(Date.now() + HOLD_AFTER_INTERACTION);
    },
    [n],
  );

  // Visível no ecrã?
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Separador do browser activo?
  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Fim da pausa após interacção → retoma
  useEffect(() => {
    const wait = holdUntil - Date.now();
    if (wait <= 0) return undefined;
    const t = setTimeout(() => setTick((x) => x + 1), wait + 20);
    return () => clearTimeout(t);
  }, [holdUntil]);

  // Avanço automático (cada cartão começa desfasado para não mudarem todos ao mesmo tempo)
  const delay = firstRun ? INTERVAL + index * 900 : INTERVAL;
  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => goTo(i + 1, false), delay);
    return () => clearTimeout(t);
  }, [playing, i, goTo, delay, tick]);

  // Pré-carrega a foto seguinte
  useEffect(() => {
    if (n < 2) return;
    const k = (i + 1) % n;
    if (!seen.has(k)) setSeen((s) => new Set(s).add(k));
  }, [i, n, seen]);

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
    swiped.current = false;
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      swiped.current = true;
      goTo(i + (dx < 0 ? 1 : -1));
    }
  };

  const onKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(i + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(i - 1);
    } else if (e.key === "Enter") {
      setLightbox(true);
    }
  };

  if (!n) {
    return (
      <div className="media gallery">
        <span className="ph">{t(L.empty)}</span>
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className={"media gallery slider" + (playing ? " is-playing" : "")}
      role="region"
      aria-roledescription="carrossel"
      aria-label={`${title} — ${n} ${t(ui.portfolio.photos)}`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={(e) => e.currentTarget.contains(document.activeElement) && setHover(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHover(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="slides" aria-live={playing ? "off" : "polite"}>
        {photos.map((p, k) => {
          const landscape = p.width > p.height;
          const active = k === i;
          return (
            <figure
              key={p.src}
              className={"slide" + (active ? " active" : "") + (landscape ? " fit" : "")}
              style={landscape && seen.has(k) ? { "--bg": `url("${p.thumb}")` } : undefined}
              aria-hidden={!active}
            >
              {seen.has(k) && (
                <img
                  src={p.thumb}
                  width={p.width}
                  height={p.height}
                  alt={`${title} — ${t(L.photo)} ${k + 1} ${t(L.of)} ${n}`}
                  loading={k === 0 ? "lazy" : "eager"}
                  decoding="async"
                  draggable="false"
                />
              )}
            </figure>
          );
        })}
      </div>

      {/* Toque/clique na foto → galeria em ecrã inteiro */}
      <button
        type="button"
        className="slider-open"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => {
          if (swiped.current) {
            swiped.current = false;
            return;
          }
          setLightbox(true);
        }}
      />

      {n > 1 && (
        <>
          <button type="button" className="slider-arrow prev" onClick={() => goTo(i - 1)} aria-label={t(L.prev)}>
            ‹
          </button>
          <button type="button" className="slider-arrow next" onClick={() => goTo(i + 1)} aria-label={t(L.next)}>
            ›
          </button>

          <div className="slider-bar">
            <div className="slider-dots" role="group" aria-label={t(L.choose)}>
              {photos.map((p, k) => (
                <button
                  key={p.src}
                  type="button"
                  className={k === i ? "active" : ""}
                  onClick={() => goTo(k)}
                  aria-label={`${t(L.photo)} ${k + 1}`}
                  aria-current={k === i ? "true" : undefined}
                />
              ))}
            </div>
            <button
              type="button"
              className="slider-pause"
              onClick={() => setUserPaused((v) => !v)}
              aria-label={t(userPaused ? L.resume : L.pause)}
              aria-pressed={userPaused}
            >
              {userPaused ? "▶" : "❚❚"}
            </button>
          </div>

          {/* Barra de progresso do tempo de cada foto */}
          <span
            key={`${i}-${tick}-${playing}`}
            className="slider-progress"
            style={{ "--t": `${delay}ms` }}
            aria-hidden="true"
          />
        </>
      )}

      <span className="slider-count" aria-hidden="true">
        {i + 1} / {n}
      </span>

      {lightbox && (
        <Lightbox
          photos={photos}
          start={i}
          title={title}
          onClose={() => {
            setLightbox(false);
            rootRef.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </div>
  );
}
