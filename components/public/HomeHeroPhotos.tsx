import type { CSSProperties } from "react";
import { chapterPhotos } from "@/lib/content/news";

const SLIDE_SECONDS = 4;
const CYCLE_SECONDS = SLIDE_SECONDS * chapterPhotos.length;

export function HomeHeroPhotos() {
  return (
    <figure
      className="home-hero-photos"
      style={
        {
          "--home-photo-cycle": `${CYCLE_SECONDS}s`,
        } as CSSProperties
      }
    >
      <div className="home-photo-cycle">
        {chapterPhotos.map((item, index) => (
          <img
            key={item.src}
            src={item.src}
            alt={item.alt}
            className={index === 0 ? "home-photo-slide home-photo-slide--first" : "home-photo-slide"}
            style={{ animationDelay: `${index * SLIDE_SECONDS}s` }}
          />
        ))}
      </div>
      <div className="home-caption-cycle">
        {chapterPhotos.map((item, index) => (
          <p
            key={item.src}
            className={index === 0 ? "home-caption home-photo-slide home-photo-slide--first" : "home-caption home-photo-slide"}
            style={{ animationDelay: `${index * SLIDE_SECONDS}s` }}
          >
            {item.caption}
          </p>
        ))}
      </div>
    </figure>
  );
}
