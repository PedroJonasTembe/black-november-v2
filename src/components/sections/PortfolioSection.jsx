import { useLang } from "../../i18n/LanguageContext.jsx";
import { ui } from "../../i18n/ui.js";
import { getAlbum } from "../../lib/albums.js";
import InviteMockup from "../ui/InviteMockup.jsx";
import PhotoSlider from "../ui/PhotoSlider.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import StoryVideo from "../ui/StoryVideo.jsx";

function Media({ layout, media, title, index }) {
  if (layout === "story") return <StoryVideo src={media.src} poster={media.poster} title={title} />;
  if (layout === "phone") return <InviteMockup src={media.src} link={media.link} title={title} />;
  return <PhotoSlider photos={getAlbum(media.album)} title={title} index={index} />;
}

export default function PortfolioSection({ section, alt }) {
  const { t } = useLang();
  // No telemóvel, vídeos e convites deslizam na horizontal; as galerias (sliders) ficam empilhadas.
  const swipe = section.layout === "story" || section.layout === "phone";

  return (
    <section className={"section portfolio-section " + section.layout + (alt ? " alt" : "")} id={section.id}>
      <div className="container">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} intro={section.intro} />
        <div className={"work-grid " + section.layout + (swipe ? " swipe" : "")}>
          {section.items.map((item, i) => {
            const title = t(item.title);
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
        {swipe && <p className="swipe-hint">{t(ui.portfolio.swipe)} →</p>}
      </div>
    </section>
  );
}
