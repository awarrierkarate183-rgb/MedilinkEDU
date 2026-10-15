import type { Metadata } from "next";
import { SectionHub } from "@/components/public/ArticlePage";
import { PhotoCallout } from "@/components/public/PhotoCallout";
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
      <PhotoCallout />
    </>
  );
}
