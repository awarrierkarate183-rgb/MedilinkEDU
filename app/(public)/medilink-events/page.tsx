import type { Metadata } from "next";
import { SectionHub } from "@/components/public/ArticlePage";
import { MediLinkEventsBoard } from "@/components/portal/MediLinkEventsBoard";
import { CONTACT_EMAIL } from "@/lib/constants";
import { navTabByHref } from "@/lib/content/public-nav";
import { loadMediLinkListings } from "@/lib/data/medilink-listings";

export const metadata: Metadata = {
  title: "MediLink Events",
  description:
    "Volunteer openings by region, MediLink-hosted events, internships, and research opportunities MediLink publishes for every chapter.",
};

export default async function MediLinkEventsPage() {
  const tab = navTabByHref("/medilink-events");
  if (!tab) return null;
  const result = await loadMediLinkListings({ viewer: "public" });
  return (
    <>
      <SectionHub
        tab={tab}
        title="Volunteer. Events. Internships. Research."
        lead="Listings appear when an administrator publishes them. To ask in, write MediLink with the listing name, your school, and the role you want. Nothing is automatic."
      />
      <section className="band band--paper">
        <div className="container-ml grid gap-10 md:grid-cols-3">
          <div>
            <p className="kicker">01</p>
            <h2 className="mt-3 text-2xl">A listing is published</h2>
            <p className="mt-3 max-w-sm text-muted">
              Administrators post openings every chapter can see. Advisors can add listings that stay inside their own school.
            </p>
          </div>
          <div>
            <p className="kicker">02</p>
            <h2 className="mt-3 text-2xl">You write MediLink</h2>
            <p className="mt-3 max-w-sm text-muted">
              Email{" "}
              <a className="font-semibold text-navy underline" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              . Name the listing, your school, and what you are asking for. Use the contact page if you want a form.
            </p>
          </div>
          <div>
            <p className="kicker">03</p>
            <h2 className="mt-3 text-2xl">Someone replies</h2>
            <p className="mt-3 max-w-sm text-muted">
              Leadership checks that the seat is still open. You hear back if there is a next step. Empty regions stay empty until a real listing exists.
            </p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="container-ml">
          <MediLinkEventsBoard listings={result.listings} viewer="public" showIntro={false} />
        </div>
      </section>
    </>
  );
}
