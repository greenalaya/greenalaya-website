"use client";

import { homeContainerClass } from "@/components/home/home-styles";
import { Select } from "@/components/ui/select";
import { taskStatuses, type DashboardTask, type TaskStatus } from "@/lib/content/dashboard";
import { cn } from "@/lib/utils";
import { byDueDate, dashboardActions, useDashboard } from "./dashboard-store";
import {
  dashboardCardClass,
  dashboardFieldClass,
  DashboardHero,
  RemoveButton,
  TaskDetails,
} from "./dashboard-ui";

/** Tasks in three columns. A task moves with its own menu, so it works by keyboard and on phones. */
export function TaskBoard({
  tasks,
  showProject = false,
}: {
  tasks: DashboardTask[];
  showProject?: boolean;
}) {
  const { allProjects, isAdmin } = useDashboard();
  return (
    <div className="grid items-start gap-3 md:grid-cols-3 md:gap-5">
      {taskStatuses.map((status) => {
        const column = tasks.filter((task) => task.status === status).sort(byDueDate);
        return (
          <section
            key={status}
            aria-label={status}
            className="rounded-2xl bg-home-field px-4 py-3 md:p-4 dark:border dark:border-home-line"
          >
            <h3 className="flex items-center justify-between text-lg font-semibold sm:text-xl">
              {status}
              <span className="text-base text-home-muted tabular-nums">{column.length}</span>
            </h3>
            {column.length ? (
              <ul className="mt-3 grid gap-3">
                {column.map((task) => (
                  <li
                    key={task.id}
                    className={cn(
                      dashboardCardClass,
                      "p-3.5 sm:p-4 dark:border-white/15 dark:bg-black",
                    )}
                  >
                    {showProject ? (
                      <p className="text-sm font-semibold text-home-accent">
                        {allProjects.find(({ slug }) => slug === task.project)?.name}
                      </p>
                    ) : null}
                    <h4 className="leading-snug font-semibold break-words">{task.title}</h4>
                    <TaskDetails task={task} />
                    <div className="mt-3 flex items-center gap-1">
                      <Select
                        name={`task-${task.id}-status`}
                        aria-label={`Status of “${task.title}”`}
                        value={task.status}
                        onChange={(event) =>
                          dashboardActions.moveTask(task, event.target.value as TaskStatus)
                        }
                        className={dashboardFieldClass}
                      >
                        {taskStatuses.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </Select>
                      {isAdmin ? (
                        <RemoveButton
                          label={`Remove task “${task.title}”`}
                          question={`Remove the task “${task.title}”?\n\nIt can’t be brought back.`}
                          onRemove={() => dashboardActions.removeTask(task)}
                        />
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-home-muted max-md:sr-only">Nothing here.</p>
            )}
          </section>
        );
      })}
    </div>
  );
}

/** /dashboard/my-tasks: the signed-in person's tasks, across their projects. */
export function MyTasks() {
  const { me, tasks, projects } = useDashboard();
  return (
    <>
      <DashboardHero title="My tasks" />
      <div className={cn(homeContainerClass, "py-6 sm:py-10")}>
        <h2 className="sr-only">Tasks by status</h2>
        <TaskBoard
          showProject
          tasks={tasks.filter(
            (task) => task.personId === me.id && projects.some(({ slug }) => slug === task.project),
          )}
        />
      </div>
    </>
  );
}
