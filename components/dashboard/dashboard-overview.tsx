"use client";

import { Plus, Sprout, Undo2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { homeButtonClass, homeContainerClass } from "@/components/home/home-styles";
import { Input } from "@/components/ui/input";
import { sectionTitleClass } from "@/lib/typography";
import { cn } from "@/lib/utils";
import {
  byDueDate,
  dashboardActions,
  isOverdue,
  useDashboard,
  type DashboardProject,
} from "./dashboard-store";
import {
  dashboardCardClass,
  dashboardFieldClass,
  dashboardLabelClass,
  dashboardSmallHeadingClass,
  DashboardHero,
  HealthTag,
  newestFirst,
  ProgressBar,
  TaskDetails,
  UpdateList,
} from "./dashboard-ui";

export function ProjectPicture({
  project,
  sizes,
  eager = false,
}: {
  project: DashboardProject;
  sizes: string;
  eager?: boolean;
}) {
  if (!project.image) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#4caf50]/25 to-[#1b5e20]/35">
        <Sprout aria-hidden className="size-10 text-home-accent sm:size-14" />
      </div>
    );
  }
  const className = project.isLogo ? "object-contain p-3 sm:p-6" : "object-cover";
  const loading = eager ? "eager" : "lazy";
  return (
    <>
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        sizes={sizes}
        loading={loading}
        className={cn(className, project.imageDark && "dark:hidden")}
        style={{ objectPosition: project.imagePosition }}
      />
      {project.imageDark ? (
        <Image
          src={project.imageDark}
          alt={project.imageAlt}
          fill
          sizes={sizes}
          loading={loading}
          className={cn(className, "hidden dark:block")}
        />
      ) : null}
    </>
  );
}

function ProjectCard({ project }: { project: DashboardProject }) {
  const { tasks, today } = useDashboard();
  const own = tasks.filter((task) => task.project === project.slug);
  return (
    <li>
      <Link
        href={`/dashboard/projects/${project.slug}`}
        className={cn(
          dashboardCardClass,
          "group flex h-full overflow-hidden sm:flex-col text-home-ink no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-20px_rgb(24_61_50/0.5)] motion-reduce:hover:translate-y-0",
        )}
      >
        <div className="relative w-28 shrink-0 overflow-hidden bg-home-field sm:aspect-[16/8] sm:w-auto">
          <ProjectPicture
            project={project}
            sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 224px"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3.5 sm:gap-3 sm:p-4">
          <div className="flex flex-1 flex-col items-start gap-x-3 gap-y-1.5 sm:flex-row sm:flex-wrap sm:justify-between">
            <h3 className="text-lg leading-snug font-semibold group-hover:text-home-accent sm:text-xl">
              {project.name}
            </h3>
            <HealthTag overdue={own.filter((task) => isOverdue(task, today)).length} />
          </div>
          <ProgressBar
            done={own.filter((task) => task.status === "Done").length}
            total={own.length}
          />
        </div>
      </Link>
    </li>
  );
}

function AddProjectForm({ onClose }: { onClose: () => void }) {
  const { allProjects, hiddenProjects } = useDashboard();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    if (!name || saving) return;
    const sameName = (project: DashboardProject) =>
      project.name.toLowerCase() === name.toLowerCase();
    if (hiddenProjects.some(sameName)) {
      setError("This project was removed. Put it back from the list below.");
      return;
    }
    if (allProjects.some(sameName)) {
      setError("There is already a project with this name.");
      return;
    }
    setSaving(true);
    const saved = await dashboardActions.addProject({
      name,
      summary: String(form.get("summary") ?? "").trim(),
    });
    setSaving(false);
    if (saved) onClose();
  }

  return (
    <form
      onSubmit={onSubmit}
      onChange={() => setError("")}
      aria-labelledby="add-project-title"
      className={cn(dashboardCardClass, "mt-4 p-4 sm:mt-6 sm:p-5")}
    >
      <h2 id="add-project-title" className={dashboardSmallHeadingClass}>
        Add a project
      </h2>
      <p className="mt-1 text-sm text-home-muted">
        Only in this dashboard. It won’t appear on the public website.
      </p>
      <div className="mt-3 grid gap-3 sm:mt-4 sm:gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div>
          <label htmlFor="project-name" className={dashboardLabelClass}>
            Project name
          </label>
          <Input
            id="project-name"
            name="name"
            required
            autoFocus
            maxLength={80}
            autoComplete="off"
            aria-describedby={error ? "add-project-error" : undefined}
            className={dashboardFieldClass}
          />
        </div>
        <div>
          <label htmlFor="project-summary" className={dashboardLabelClass}>
            Short description (optional)
          </label>
          <Input
            id="project-summary"
            name="summary"
            maxLength={200}
            autoComplete="off"
            className={dashboardFieldClass}
          />
        </div>
      </div>
      {error ? (
        <p
          id="add-project-error"
          role="alert"
          className="mt-3 text-sm font-semibold text-destructive"
        >
          {error}
        </p>
      ) : null}
      <div className="mt-4 flex gap-2">
        <button
          type="submit"
          disabled={saving}
          className={cn(
            homeButtonClass,
            "min-h-11 cursor-pointer disabled:opacity-60 max-sm:flex-1",
          )}
        >
          {saving ? "Adding…" : "Add project"}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="min-h-11 cursor-pointer rounded-full border border-home-ink/20 px-5 text-sm font-semibold transition-colors hover:bg-[#4caf50]/15 max-sm:flex-1"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

/** /dashboard: every project this person can open, what is due next, and the latest updates. */
export function DashboardOverview() {
  const { projects, tasks, updates, isAdmin, hiddenProjects } = useDashboard();
  const [adding, setAdding] = useState(false);
  const slugs = new Set(projects.map(({ slug }) => slug));
  const ownTasks = tasks.filter((task) => slugs.has(task.project));
  const open = ownTasks.filter((task) => task.status !== "Done").sort(byDueDate);

  return (
    <>
      <DashboardHero title="Our projects" className="max-sm:text-center" />

      <section aria-label="Projects" className={cn(homeContainerClass, "py-6 sm:py-10")}>
        {projects.length || isAdmin ? (
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
            {isAdmin && !adding ? (
              <li>
                <button
                  type="button"
                  onClick={() => setAdding(true)}
                  className="flex h-full min-h-16 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-home-ink/20 p-4 text-lg font-semibold text-home-accent transition-colors hover:border-home-accent hover:bg-[#4caf50]/10"
                >
                  <Plus aria-hidden className="size-5" />
                  Add a project
                </button>
              </li>
            ) : null}
          </ul>
        ) : (
          <p className="text-lg">You have no projects yet. Ask an admin to give you access.</p>
        )}
        {adding ? <AddProjectForm onClose={() => setAdding(false)} /> : null}
        {isAdmin && hiddenProjects.length ? (
          <section aria-labelledby="removed-title" className="mt-6 sm:mt-8">
            <h2 id="removed-title" className="font-semibold text-home-muted">
              Removed from the dashboard
            </h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {hiddenProjects.map((project) => (
                <li key={project.slug} className="max-sm:w-full">
                  <button
                    type="button"
                    onClick={() => dashboardActions.putBackProject(project)}
                    className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-full border border-home-ink/20 px-4 text-sm transition-colors hover:bg-[#4caf50]/15"
                  >
                    {project.name}
                    <span className="inline-flex items-center gap-1.5 font-semibold text-home-accent">
                      <Undo2 aria-hidden className="size-4" />
                      Put back
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </section>

      <div className="bg-home-field">
        <div className={cn(homeContainerClass, "py-8 sm:py-12")}>
          <h2 className={sectionTitleClass}>What’s happening</h2>
          <div className="mt-4 grid gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-2">
            <section className={cn(dashboardCardClass, "p-5 sm:p-6")}>
              <h3 className={dashboardSmallHeadingClass}>Due next</h3>
              {open.length ? (
                <ul className="mt-2">
                  {open.slice(0, 4).map((task) => (
                    <li key={task.id} className="border-b border-home-ink/10 py-4 last:border-0">
                      <Link
                        href={`/dashboard/projects/${task.project}`}
                        className="font-semibold break-words text-home-ink hover:text-home-accent hover:underline"
                      >
                        {task.title}
                      </Link>
                      <TaskDetails task={task} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-home-muted">No open tasks.</p>
              )}
            </section>
            <section className={cn(dashboardCardClass, "p-5 sm:p-6")}>
              <h3 className={dashboardSmallHeadingClass}>Latest updates</h3>
              <UpdateList
                showProject
                updates={updates
                  .filter((update) => slugs.has(update.project))
                  .sort(newestFirst)
                  .slice(0, 4)}
              />
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
