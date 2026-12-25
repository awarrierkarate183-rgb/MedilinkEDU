"use client";

import { useEffect, useState } from "react";
import { chapterPhotos } from "@/lib/content/news";

export function HomeHeroPhotos() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % chapterPhotos.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const photo = chapterPhotos[active];

  return (
    <figure>
      <div className="home-photo-cycle">
        {chapterPhotos.map((item, index) => (
          <img
            key={item.src}
            src={item.src}
            alt={index === active ? item.alt : ""}
            className={`news-photo ${index === active ? "news-photo--on" : "news-photo--off"}`}
          />
        ))}
      </div>
      <figcaption className="home-caption">{photo.caption}</figcaption>
    </figure>
  );
}
