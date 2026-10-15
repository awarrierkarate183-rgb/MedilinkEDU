import { PortalEmpty } from "@/components/portal/PortalEmpty";

const catalog: Record<
  string,
  { title: string; body: string }
> = {
  competitions: {
    title: "Open Competitions in the advisor menu.",
    body: "Register students, set the Legacy roster, and assign Legacy events on that page.",
  },
  submissions: {
    title: "Open Submissions in the advisor menu.",
    body: "Chapter ideas from Ideas Lab and prerequisite files from Projects land there.",
  },
  reports: {
    title: "Reports",
    body: "CSV exports for roster, participation, curriculum, activity, points, and projects appear when this chapter has those records. Use Members, Competitions, and Points for the live lists today. This page will not invent a spreadsheet.",
  },
};

export default async function AdvisorSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const copy = catalog[section];
  if (!copy) {
    return <PortalEmpty title="Page not found" body="This advisor tool is not available." />;
  }
  return <PortalEmpty title={copy.title} body={copy.body} />;
}

export function generateStaticParams() {
  return Object.keys(catalog).map((section) => ({ section }));
}
