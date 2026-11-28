import { useState } from "react";
import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import { getAlbum } from "../../lib/albums.js";
import InviteMockup from "../ui/InviteMockup.jsx";
import Lightbox from "../ui/Lightbox.jsx";
import PhotoMosaic from "../ui/PhotoMosaic.jsx";
import PhotoSlider from "../ui/PhotoSlider.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import StoryVideo from "../ui/StoryVideo.jsx";

function Media({ layout, media, title, index }) {
  if (layout === "story") return <StoryVideo src={media.src} poster={media.poster} title={title} />;
  if (layout === "phone") return <InviteMockup src={media.src} link={media.link} title={title} />;
  return <PhotoSlider photos={getAlbum(media.album)} title={title} index={index} />;
}

/**
 * Cartão de álbum: slider automático + "Ver trabalho completo", que abre
 * as mesmas fotos em ecrã inteiro (dentro do site, sem sair para outra página).
 */
function GalleryWork({ item, title, index }) {
  const { t } = useLang();
  const photos = getAlbum(item.media?.album);
  const [start, setStart] = useState(null); // null = galeria fechada

  return (
    <article className="work" data-reveal style={{ "--i": index }}>
      <PhotoSlider photos={photos} title={title} index={index} onOpen={setStart} paused={start !== null} />
      <div className="work-body">
        <h3>{title}</h3>
        <p>{t(item.text)}</p>
        {photos.length > 0 && (
          <button type="button" className="work-link" onClick={() => setStart(0)}>
            {t(ui.portfolio.viewWork)} <span aria-hidden="true">↗</span>
          </button>
        )}
      </div>
      {start !== null && <Lightbox photos={photos} start={start} title={title} onClose={() => setStart(null)} />}
    </article>
  );
}

export default function PortfolioSection({ section, alt }) {
  const { t } = useLang();
  // No telemóvel, vídeos e convites deslizam na horizontal; as galerias (sliders) ficam empilhadas.
  const swipe = section.layout === "story" || section.layout === "phone";

  return (
    <section className={"section portfolio-section " + section.layout + (alt ? " alt" : "")} id={section.id}>
      <div className="container">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} intro={section.intro} />
        {section.layout === "mosaic" ? (
          <PhotoMosaic photos={getAlbum(section.album)} title={t(section.albumTitle)} />
        ) : (
        <div className={"work-grid " + section.layout + (swipe ? " swipe" : "")}>
          {section.items.map((item, i) => {
            const title = t(item.title);
            if (section.layout === "gallery") return <GalleryWork key={item.key} item={item} title={title} index={i} />;
            const media = item.media || {};
            return (
              <article className="work" key={item.key} data-reveal style={{ "--i": i }}>
                <Media layout={section.layout} media={media} title={title} index={i} />
                <div className="work-body">
                  <h3>{title}</h3>
                  <p>{t(item.text)}</p>
                  {media.link && section.layout !== "story" && (
                    <a className="work-link" href={media.link} target="_blank" rel="noopener noreferrer">
                      {t(ui.portfolio.viewWork)} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        )}
        {swipe && <p className="swipe-hint">{t(ui.portfolio.swipe)} →</p>}
      </div>
    </section>
  );
}
