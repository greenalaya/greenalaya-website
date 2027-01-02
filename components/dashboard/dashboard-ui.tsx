"use client";

import { CalendarDays, Trash2 } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { homeContainerClass, homeMeadowSkyClass } from "@/components/home/home-styles";
import type { DashboardPerson, DashboardTask, DashboardUpdate } from "@/lib/content/dashboard";
import { formatLongDate } from "@/lib/format";
import { pageTitleClass } from "@/lib/typography";
import { cn } from "@/lib/utils";
import { dashboardActions, isOverdue, useDashboard } from "./dashboard-store";

/** White cards on the site's ivory and sage bands. */
export const dashboardCardClass = "rounded-2xl border border-home-line bg-home-surface";

/** Form fields: the site's inputs, at a comfortable size to tap (16px text, 44px tall). */
export const dashboardFieldClass =
  "h-11 border-home-ink/20 bg-home-surface text-base text-home-ink focus-visible:ring-2 focus-visible:ring-home-accent/50";

export const dashboardLabelClass = "mb-1.5 block text-sm font-semibold text-home-ink";

/** Card and form headings, set like the cards on the site's other pages. */
export const dashboardSmallHeadingClass = "text-xl leading-snug font-semibold text-home-ink";

const initialsOf = (name: string) => {
  const words = name.trim().split(/\s+/);
  return [words[0], words.length > 1 ? words[words.length - 1] : ""]
    .map((word) => Array.from(word)[0] ?? "")
    .join("")
    .toUpperCase();
};

/** Someone's photo, or their initials. Decorative: their name is always next to it. */
export function Avatar({ person, className }: { person: DashboardPerson; className: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#2e7d32] to-[#1b5e20] font-bold text-white",
        className,
      )}
    >
      {person.photo ? (
        <Image
          src={person.photo}
          alt=""
          width={256}
          height={256}
          unoptimized
          className="size-full object-cover"
        />
      ) : (
        initialsOf(person.name)
      )}
    </span>
  );
}

/** The top of each dashboard page: the title on the homepage's sky colours. */
export function DashboardHero({
  title,
  children,
  aside,
  className,
}: {
  title: string;
  children?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(homeMeadowSkyClass, "dark:bg-home-ground dark:bg-none")}>
      <div
        className={cn(
          homeContainerClass,
          "grid items-center gap-x-12 gap-y-4 py-5 sm:gap-y-6 sm:py-8",
          aside && "md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]",
          className,
        )}
      >
        <div>
          <h1 className={cn(pageTitleClass, "text-home-ink")}>{title}</h1>
          {children}
        </div>
        {aside}
      </div>
    </div>
  );
}

export function ProgressBar({ done, total }: { done: number; total: number }) {
  return (
    <div>
      <div
        aria-hidden
        className="h-2.5 overflow-hidden rounded-full bg-home-field dark:bg-white/15"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#1b5e20] to-[#4caf50]"
          style={{ width: `${total ? (done / total) * 100 : 0}%` }}
        />
      </div>
      <p className="mt-2 text-sm text-home-muted tabular-nums">
        {total ? `${done} of ${total} tasks done` : "No tasks yet"}
      </p>
    </div>
  );
}

/** The site's status colours: amber when something is overdue, green when nothing is. */
export function HealthTag({ overdue }: { overdue: number }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap",
        overdue
          ? "bg-status-ongoing-bg text-status-ongoing-fg"
          : "bg-status-completed-bg text-status-completed-fg",
      )}
    >
      {overdue ? `${overdue} overdue` : "On track"}
    </span>
  );
}

/** A task's person and due date, with a tag when it is late. */
export function TaskDetails({ task }: { task: DashboardTask }) {
  const { people, today } = useDashboard();
  const person = people.find(({ id }) => id === task.personId)?.name ?? "No one yet";
  return (
    <>
      <p className="mt-1 text-sm break-words text-home-muted">{person}</p>
      <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-home-ink">
        <CalendarDays aria-hidden className="size-4 shrink-0 text-home-accent" />
        {formatLongDate(task.due)}
        {isOverdue(task, today) ? (
          <span className="rounded-full bg-status-ongoing-bg px-2.5 py-0.5 text-xs font-bold text-status-ongoing-fg">
            Overdue
          </span>
        ) : null}
      </p>
    </>
  );
}

/** A small bin button that asks first, since what it removes can't be brought back. */
export function RemoveButton({
  label,
  question,
  onRemove,
}: {
  label: string;
  question: string;
  onRemove: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title="Remove"
      onClick={() => {
        if (window.confirm(question)) onRemove();
      }}
      className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-home-muted transition-colors hover:bg-destructive/10 hover:text-destructive"
    >
      <Trash2 aria-hidden className="size-4" />
    </button>
  );
}

/** Updates, newest first. */
export function UpdateList({
  updates,
  showProject = false,
}: {
  updates: DashboardUpdate[];
  showProject?: boolean;
}) {
  const { allProjects, isAdmin } = useDashboard();
  if (updates.length === 0) return <p className="mt-4 text-home-muted">No updates yet.</p>;

  return (
    <ul className="mt-2">
      {updates.map((update) => (
        <li
          key={update.id}
          className="flex items-start gap-2 border-b border-home-ink/10 py-3 last:border-0 sm:py-4"
        >
          <div className="min-w-0 flex-1">
            <p className="break-words whitespace-pre-line text-home-ink">{update.text}</p>
            <p className="mt-1 text-sm break-words text-home-muted">
              {[
                showProject && allProjects.find(({ slug }) => slug === update.project)?.name,
                update.author,
                formatLongDate(update.date),
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </div>
          {isAdmin ? (
            <RemoveButton
              label={`Remove update by ${update.author}: ${update.text.slice(0, 60)}`}
              question={`Remove this update by ${update.author}?\n\nIt can’t be brought back.`}
              onRemove={() => dashboardActions.removeUpdate(update)}
            />
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export const newestFirst = (a: DashboardUpdate, b: DashboardUpdate) =>
  b.date.localeCompare(a.date) || b.id - a.id;
