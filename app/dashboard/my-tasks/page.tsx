import { MyTasks } from "@/components/dashboard/dashboard-tasks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "My tasks",
  description: "Your tasks across Greenalaya Nepal's projects.",
  path: "/dashboard/my-tasks",
  noIndex: true,
});

export default function MyTasksPage() {
  return <MyTasks />;
}
