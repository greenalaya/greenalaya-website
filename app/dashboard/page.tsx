import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Team dashboard",
  description: "How Greenalaya Nepal's projects are going, for the team.",
  path: "/dashboard",
  noIndex: true,
});

export default function DashboardPage() {
  return <DashboardOverview />;
}
