"use client";

import { ArrowLeft, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  homeArrowLinkClass,
  homeButtonClass,
  homeContainerClass,
} from "@/components/home/home-styles";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { sectionTitleClass } from "@/lib/typography";
import { cn } from "@/lib/utils";
import { ProjectPicture } from "./dashboard-overview";
import { canOpen, dashboardActions, isOverdue, useDashboard } from "./dashboard-store";
import { TaskBoard } from "./dashboard-tasks";
import {
  dashboardCardClass,
  dashboardFieldClass,
  DashboardHero,
  dashboardLabelClass,
  dashboardSmallHeadingClass,
  HealthTag,
  newestFirst,
  ProgressBar,
  UpdateList,
} from "./dashboard-ui";

const fieldText = (form: FormData, name: string) => String(form.get(name) ?? "").trim();

function AddTaskForm({ slug }: { slug: string }) {
  const { people } = useDashboard();

  const [saving, setSaving] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    const title = fieldText(form, "title");
    if (!title || saving) return;
    setSaving(true);
    const saved = await dashboardActions.addTask({
      project: slug,
      title,
      personId: Number(form.get("person")),
      due: fieldText(form, "due"),
    });
    setSaving(false);
    if (saved) element.reset();
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-labelledby="add-task-title"
      className={cn(dashboardCardClass, "mt-4 p-4 sm:mt-6 sm:p-5")}
    >
      <h3 id="add-task-title" className={dashboardSmallHeadingClass}>
        Add a task
      </h3>
      <div className="mt-3 grid grid-cols-2 items-end gap-3 sm:mt-4 sm:gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
        <div className="max-md:col-span-2">
          <label htmlFor="task-title" className={dashboardLabelClass}>
            Task
          </label>
          <Input
            id="task-title"
            name="title"
            required
            maxLength={120}
            autoComplete="off"
            className={dashboardFieldClass}
          />
        </div>
        <div>
          <label htmlFor="task-person" className={dashboardLabelClass}>
            Person
          </label>
          <Select id="task-person" name="person" className={dashboardFieldClass}>
            {people
              .filter((person) => canOpen(person, slug))
              .map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name}
                </option>
              ))}
          </Select>
        </div>
        <div>
          <label htmlFor="task-due" className={dashboardLabelClass}>
            Due date
          </label>
          <Input
            id="task-due"
            name="due"
            type="date"
            required
            className={cn(dashboardFieldClass, "dark:[color-scheme:dark]")}
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className={cn(
            homeButtonClass,
            "min-h-11 cursor-pointer disabled:opacity-60 max-md:col-span-2",
          )}
        >
          {saving ? "Adding…" : "Add task"}
        </button>
      </div>
    </form>
  );
}

function PostUpdateForm({ slug }: { slug: string }) {
  const [saving, setSaving] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    const text = fieldText(new FormData(element), "text");
    if (!text || saving) return;
    setSaving(true);
    const saved = await dashboardActions.postUpdate(slug, text);
    setSaving(false);
    // Not saved: what was typed stays, to try again.
    if (saved) element.reset();
  }

  return (
    <form onSubmit={onSubmit} className={cn(dashboardCardClass, "h-fit p-4 sm:p-6")}>
      <label htmlFor="update-text" className={cn(dashboardSmallHeadingClass, "block")}>
        What was done, and what comes next?
      </label>
      <Textarea
        id="update-text"
        name="text"
        required
        maxLength={1000}
        className={cn(dashboardFieldClass, "mt-3 h-auto min-h-24 sm:mt-4 sm:min-h-32")}
      />
      <button
        type="submit"
        disabled={saving}
        className={cn(homeButtonClass, "mt-4 cursor-pointer disabled:opacity-60")}
      >
        {saving ? "Posting…" : "Post update"}
      </button>
    </form>
  );
}

const backLink = (
  <Link href="/dashboard" className={homeArrowLinkClass}>
    <ArrowLeft aria-hidden className="size-4" />
    All projects
  </Link>
);

/** /dashboard/projects/<slug>: one project's tasks and updates. */
export function DashboardProjectPage({ slug }: { slug: string }) {
  const { projects, tasks, updates, today, me, isAdmin } = useDashboard();
  const router = useRouter();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <DashboardHero title="You can’t open this project">
        <p className="mt-4 text-lg">Ask an admin to give you access.</p>
        <div className="mt-4">{backLink}</div>
      </DashboardHero>
    );
  }

  const own = tasks.filter((task) => task.project === slug);

  async function removeProject() {
    const sure = window.confirm(
      project!.isAdded
        ? `Remove ${project!.name}?\n\nIts tasks and updates are removed too. They can’t be brought back.`
        : `Remove ${project!.name} from the dashboard?\n\nIts tasks and updates are kept, and you can put it back from the Projects page. The public website doesn’t change.`,
    );
    if (!sure) return;
    const remove = project!.isAdded ? dashboardActions.removeProject : dashboardActions.hideProject;
    if (await remove(project!)) router.replace("/dashboard");
  }

  return (
    <>
      <DashboardHero
        title={project.name}
        aside={
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-home-surface shadow-[0_30px_60px_-34px_rgb(24_61_50/0.6)] max-md:hidden">
            <ProjectPicture project={project} sizes="352px" eager />
          </div>
        }
      >
        {project.title ? (
          <p className="mt-2 max-w-[60ch] leading-relaxed sm:text-lg">{project.title}</p>
        ) : null}
        <div className="mt-3 max-w-md sm:mt-5">
          <ProgressBar
            done={own.filter((task) => task.status === "Done").length}
            total={own.length}
          />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
          <HealthTag overdue={own.filter((task) => isOverdue(task, today)).length} />
          {backLink}
          {isAdmin ? (
            <button
              type="button"
              onClick={removeProject}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-home-muted transition-colors hover:text-destructive"
            >
              <Trash2 aria-hidden className="size-4" />
              Remove project
            </button>
          ) : null}
        </div>
      </DashboardHero>

      <section aria-labelledby="tasks-title" className={cn(homeContainerClass, "py-6 sm:py-10")}>
        <h2 id="tasks-title" className={cn(sectionTitleClass, "mb-4 sm:mb-6")}>
          Tasks
        </h2>
        <TaskBoard tasks={own} />
        {isAdmin || me.role === "Lead" ? <AddTaskForm slug={slug} /> : null}
      </section>

      <section aria-labelledby="updates-title" className="bg-home-field">
        <div className={cn(homeContainerClass, "py-8 sm:py-12")}>
          <h2 id="updates-title" className={sectionTitleClass}>
            Updates
          </h2>
          <div className="mt-4 grid gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-2">
            <PostUpdateForm slug={slug} />
            <div className={cn(dashboardCardClass, "px-4 py-1 sm:px-6 sm:py-2")}>
              <UpdateList
                updates={updates.filter((update) => update.project === slug).sort(newestFirst)}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
