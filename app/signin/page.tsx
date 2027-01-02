import { DashboardSignIn } from "@/components/dashboard/dashboard-sign-in";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Team sign-in",
  description: "Sign in to Greenalaya Nepal's team dashboard.",
  path: "/signin",
  noIndex: true,
});

/** Signing in to the team dashboard (/dashboard). Not indexed and not linked from public pages. */
export default function SignInPage() {
  return <DashboardSignIn />;
}
