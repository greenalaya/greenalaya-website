"use client";

import { FolderKanban, ListChecks, Users } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { homeContainerClass } from "@/components/home/home-styles";
import { cn } from "@/lib/utils";
import { DashboardProfile } from "./dashboard-profile";
import {
  DashboardChoosePassword,
  DashboardFailed,
  DashboardNotOnTeam,
  DashboardLoading,
} from "./dashboard-sign-in";
import {
  afterSignIn,
  canOpen,
  dashboardActions,
  DashboardSessionContext,
  useDashboardSnapshot,
  type DashboardProject,
} from "./dashboard-store";

const navItems = [
  { href: "/dashboard", label: "Projects", icon: FolderKanban, adminOnly: false },
  { href: "/dashboard/my-tasks", label: "My tasks", icon: ListChecks, adminOnly: false },
  { href: "/dashboard/team", label: "Team", icon: Users, adminOnly: true },
];

const quietButtonClass =
  "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-semibold text-home-ink transition-colors hover:bg-[#4caf50]/15";

/** How long a message with its Undo button stays. */
const NOTICE_MS = 8000;

function DashboardNotice({ message, undo }: { message: string; undo?: () => void }) {
  return (
    <div className="fixed inset-x-4 bottom-4 z-50 mx-auto flex w-fit max-w-[calc(100%-2rem)] min-h-14 items-center gap-4 rounded-full bg-[#183d32] px-5 py-2 has-[button]:pr-2 text-sm font-semibold text-white shadow-[0_12px_32px_rgb(0_0_0/0.3)]">
      <span className="min-w-0 break-words">{message}</span>
      {undo ? (
        <button
          type="button"
          onClick={undo}
          className="min-h-10 cursor-pointer rounded-full bg-white px-4 font-bold text-[#183d32] transition-colors hover:bg-[#dde6d7]"
        >
          Undo
        </button>
      ) : null}
    </div>
  );
}

/**
 * The frame of every dashboard page: sends people to /signin until they are signed in, then
 * shows the dashboard's own menu and the page.
 */
export function DashboardShell({
  projects,
  children,
}: {
  projects: DashboardProject[];
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const snapshot = useDashboardSnapshot();
  const notice = snapshot.notice;

  const { status, data, personId, today } = snapshot;
  const wasSignedIn = useRef(false);

  useEffect(() => {
    if (status === "ready") wasSignedIn.current = true;
    if (status !== "signed-out") return;
    // Someone who opened a project's address comes back to it; after signing out, the next
    // person starts at the projects.
    afterSignIn.path = wasSignedIn.current ? "/dashboard" : pathname;
    router.replace("/signin");
  }, [status, pathname, router]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(dashboardActions.dismissNotice, NOTICE_MS);
    return () => clearTimeout(timer);
  }, [notice]);

  const me = data.people.find(({ id }) => id === personId);

  const noticeArea = (
    <div aria-live="polite">
      {notice ? <DashboardNotice message={notice.message} undo={notice.undo} /> : null}
    </div>
  );

  if (status === "loading" || status === "signed-out") return <DashboardLoading />;
  if (status === "failed" || status === "not-set-up") {
    return (
      <>
        <DashboardFailed notSetUp={status === "not-set-up"} />
        {noticeArea}
      </>
    );
  }
  if (status === "choose-password") return <DashboardChoosePassword email={snapshot.email} />;
  if (!me) {
    return (
      <>
        <DashboardNotOnTeam email={snapshot.email} />
        {noticeArea}
      </>
    );
  }

  const isAdmin = me.role === "Admin";
  const allProjects: DashboardProject[] = [
    ...data.addedProjects.map(({ slug, name, summary }) => ({
      slug,
      name,
      title: summary,
      image: null,
      imageAlt: "",
      isLogo: false,
      isAdded: true,
    })),
    ...projects.filter(({ slug }) => !data.hidden.includes(slug)),
  ];
  const session = {
    ...data,
    me,
    isAdmin,
    today,
    allProjects,
    projects: allProjects.filter(({ slug }) => canOpen(me, slug)),
    hiddenProjects: projects.filter(({ slug }) => data.hidden.includes(slug)),
  };

  return (
    <DashboardSessionContext.Provider value={session}>
      <main className="min-h-svh bg-home-ground pt-18 text-home-ink">
        <div className="border-b border-home-line bg-home-surface">
          <div className={cn(homeContainerClass, "flex items-center justify-between gap-x-3 py-2")}>
            <nav aria-label="Dashboard" className="-ml-2 flex min-w-0 flex-wrap sm:-ml-4 sm:gap-1">
              {navItems
                .filter((item) => isAdmin || !item.adminOnly)
                .map(({ href, label, icon: Icon }) => {
                  const active =
                    href === pathname ||
                    (href === "/dashboard" && pathname.startsWith("/dashboard/projects/"));
                  return (
                    <Link
                      key={href}
                      href={href}
                      aria-current={href === pathname ? "page" : undefined}
                      className={cn(
                        quietButtonClass,
                        "no-underline max-sm:px-3",
                        active && "bg-[#4caf50]/15 dark:bg-[#4caf50]/25",
                      )}
                    >
                      <Icon aria-hidden className="size-4 text-home-accent max-sm:hidden" />
                      {label}
                      {href === "/dashboard/team" && data.requests.length ? (
                        <span className="rounded-full bg-status-ongoing-bg px-2 py-0.5 text-xs font-bold text-status-ongoing-fg">
                          {data.requests.length}
                          <span className="max-sm:sr-only"> waiting</span>
                        </span>
                      ) : null}
                    </Link>
                  );
                })}
            </nav>
            <DashboardProfile email={snapshot.email} />
          </div>
        </div>

        {children}
      </main>
      {noticeArea}
    </DashboardSessionContext.Provider>
  );
}
