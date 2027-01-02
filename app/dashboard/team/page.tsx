import { DashboardTeam } from "@/components/dashboard/dashboard-team";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Dashboard team",
  description: "Who can open each project in the team dashboard.",
  path: "/dashboard/team",
  noIndex: true,
});

export default function DashboardTeamPage() {
  return <DashboardTeam />;
}
