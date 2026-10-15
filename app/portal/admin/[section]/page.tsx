import { PortalEmpty } from "@/components/portal/PortalEmpty";

const catalog: Record<string, { title: string; body: string }> = {
  chapters: {
    title: "Chapter management",
    body: "Create, approve, suspend, reactivate, assign advisors, and generate join QR codes. Prefer archive over deletion.",
  },
  users: {
    title: "Users",
    body: "Open Users in the admin menu. That list is the live roster of accounts.",
  },
  events: {
    title: "This page is not a third events calendar.",
    body: "Competition packets and entries live on Competitions. Volunteer days, internships, and hosted program days live on MediLink Events. Use those two tools. Nothing is invented here to fill a third list.",
  },
  competitions: {
    title: "Open Competitions in the admin menu.",
    body: "Enter results, lock the Legacy roster, publish rankings, and manage the invitational there.",
  },
  curriculum: {
    title: "Curriculum files",
    body: "Public titles already exist on the website. Lesson files appear here after leadership uploads them. Track 1 Module 1.1 is already on the advisor and student Curriculum pages. This desk stays quiet until more files are attached.",
  },
  resources: {
    title: "Resource library",
    body: "Guides and templates show up after someone uploads a real file. Access stays public, member, advisor, or admin. Rubrics for Normal and Legacy events are already on Guides.",
  },
  news: {
    title: "News review",
    body: "Chapter photos go to medi.link.edu@gmail.com first. Accepted pictures appear on the public News pages. This desk will list submissions when a review queue is wired. It will not invent a second school to look busy.",
  },
  sponsors: {
    title: "Approved sponsors",
    body: "A sponsor row needs a real organization and an approved tier. No logos or dollar amounts are shown until leadership records them. The public Sponsor page already says that.",
  },
  points: {
    title: "Points",
    body: "Scores land here after administrators enter results on Competitions. Public rankings stay off until the board publishes a season. Empty means no scored season yet.",
  },
  reports: {
    title: "Reports",
    body: "CSV exports for roster, participation, curriculum, activity, and points appear when those records exist. Use Chapters and Users for the live lists today.",
  },
  audit: {
    title: "Audit log",
    body: "Sensitive actions only: chapter accept or deny, role changes, and other writes that need a trail. Students never see this page. Rows appear after those actions happen.",
  },
};

export default async function AdminSection({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const copy = catalog[section];
  if (!copy) return <PortalEmpty title="Not found" body="This admin tool is not available." />;
  return <PortalEmpty title={copy.title} body={copy.body} />;
}
