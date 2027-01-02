import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { dashboardProjectNames } from "@/lib/content/dashboard";
import { seedProjects } from "@/lib/content/seed";
import { homeContent, projectStage } from "@/lib/site";

/** The site's ongoing projects, newest first, with the pictures they use elsewhere. */
const projects = seedProjects
  .filter(({ slug }) => projectStage(slug) === "ongoing")
  .sort((a, b) => (b.created_at ?? "").localeCompare(a.created_at ?? ""))
  .map(({ slug, title, image_url }) => {
    const picture = image_url ? homeContent.work.images[image_url] : undefined;
    return {
      slug,
      title,
      name: dashboardProjectNames[slug] ?? title,
      image: image_url,
      imageAlt: picture?.alt ?? "",
      imageDark: picture?.darkSrc,
      imagePosition: picture?.position,
      isLogo: picture?.isLogo ?? false,
    };
  });

/**
 * Team dashboard (/dashboard): for signed-in team members (/signin), with everything kept in Supabase.
 * Not indexed and not linked from any public page. See components/dashboard/dashboard-store.ts.
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell projects={projects}>{children}</DashboardShell>;
}
