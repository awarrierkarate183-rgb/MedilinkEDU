import type { Metadata } from "next";
import { SectionHub } from "@/components/public/ArticlePage";
import { PhotoCallout } from "@/components/public/PhotoCallout";
import { chapterPhotos } from "@/lib/content/news";
import { navTabByHref } from "@/lib/content/public-nav";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Start a chapter, partner with MediLink, sponsor students, or submit news.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <SectionHub
        tab={navTabByHref("/get-involved")!}
        title="Work with MediLink"
        lead="Start a chapter, partner, sponsor, volunteer, write us, or open chapter news. News lives in this section so the top bar stays shorter."
      />
      <section className="band">
        <div className="container-ml home-split">
          <div>
            <p className="kicker">From the chapter</p>
            <h2 className="story-title">Service that already happened.</h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-muted">
              Menstrual Movement in Morganton at NCSSM Morganton. Meeting photos
              and service photos both live on News after review.
            </p>
          </div>
          <figure>
            <img
              src={chapterPhotos[4].src}
              alt={chapterPhotos[4].alt}
              className="home-photo home-photo--meet"
            />
            <figcaption className="home-caption">{chapterPhotos[4].caption}</figcaption>
          </figure>
        </div>
      </section>
      <PhotoCallout />
    </>
  );
}
