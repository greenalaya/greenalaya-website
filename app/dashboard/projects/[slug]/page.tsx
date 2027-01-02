import type { Metadata } from "next";
import { DashboardProjectPage } from "@/components/dashboard/dashboard-project";
import { dashboardProjectNames } from "@/lib/content/dashboard";
import { seedProjects } from "@/lib/content/seed";
import { pageMetadata } from "@/lib/seo";
import { projectStage } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

// The website's ongoing projects; any other address is "not found". Projects an admin added are
// under projects/added/.
export const dynamicParams = false;

export function generateStaticParams() {
  return seedProjects
    .filter(({ slug }) => projectStage(slug) === "ongoing")
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const name = dashboardProjectNames[slug] ?? "Project";
  return pageMetadata({
    title: `${name} dashboard`,
    description: `Tasks and updates for ${name}, for the team.`,
    path: `/dashboard/projects/${slug}`,
    noIndex: true,
  });
}

export default async function DashboardProjectRoute({ params }: PageProps) {
  const { slug } = await params;
  return <DashboardProjectPage slug={slug} />;
}
