import { DashboardProjectPage } from "@/components/dashboard/dashboard-project";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Project dashboard",
  description: "Tasks and updates for one project, for the team.",
  path: "/dashboard",
  noIndex: true,
});

/** A project an admin added in the dashboard. Whether it exists is known only after signing in. */
export default async function AddedProjectRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DashboardProjectPage slug={`added/${id}`} />;
}
