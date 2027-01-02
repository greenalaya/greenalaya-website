"use client";

import { ChevronDown } from "lucide-react";
import { useState, type FormEvent } from "react";
import { homeButtonClass, homeContainerClass } from "@/components/home/home-styles";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  dashboardRoles,
  type DashboardPerson,
  type DashboardRequest,
  type DashboardRole,
} from "@/lib/content/dashboard";
import { formatLongDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { dashboardActions, useDashboard } from "./dashboard-store";
import {
  Avatar,
  dashboardCardClass,
  dashboardFieldClass,
  DashboardHero,
  dashboardLabelClass,
  dashboardSmallHeadingClass,
} from "./dashboard-ui";

const removeButtonClass =
  "min-h-11 w-fit cursor-pointer rounded-full border border-home-ink/20 px-4 text-sm font-semibold transition-colors hover:border-destructive hover:text-destructive";

function AddPersonForm() {
  const { people } = useDashboard();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    const text = (name: string) => String(form.get(name) ?? "").trim();
    const name = text("name");
    const email = text("email").toLowerCase();
    if (!name || !email || saving) return;
    const same = people.find(
      (person) => person.name.toLowerCase() === name.toLowerCase() || person.email === email,
    );
    if (same) {
      setError(
        same.email === email
          ? `${same.name} already uses this email.`
          : "This name is already on the team. Add a surname or initial to tell them apart.",
      );
      return;
    }
    setError("");
    setSaving(true);
    const saved = await dashboardActions.addPerson({
      name,
      email,
      role: form.get("role") as DashboardRole,
    });
    setSaving(false);
    if (saved) element.reset();
  }

  const fields = { required: true, autoComplete: "off", className: dashboardFieldClass };
  const describedBy = error ? "add-person-error" : undefined;

  return (
    <form
      onSubmit={onSubmit}
      onChange={() => setError("")}
      aria-labelledby="add-person-title"
      className={cn(dashboardCardClass, "mt-4 p-4 sm:mt-6 sm:p-5")}
    >
      <h2 id="add-person-title" className={dashboardSmallHeadingClass}>
        Add a team member
      </h2>
      <div className="mt-3 grid grid-cols-2 items-end gap-3 sm:mt-4 sm:gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,0.6fr)_auto]">
        <div className="max-md:col-span-2">
          <label htmlFor="person-name" className={dashboardLabelClass}>
            Name
          </label>
          <Input
            id="person-name"
            name="name"
            maxLength={80}
            aria-describedby={describedBy}
            {...fields}
          />
        </div>
        <div className="max-md:col-span-2">
          <label htmlFor="person-email" className={dashboardLabelClass}>
            Email
          </label>
          <Input
            id="person-email"
            name="email"
            type="email"
            maxLength={254}
            spellCheck={false}
            aria-describedby={describedBy}
            {...fields}
          />
        </div>
        <div>
          <label htmlFor="person-role" className={dashboardLabelClass}>
            Role
          </label>
          <Select id="person-role" name="role" className={dashboardFieldClass}>
            {dashboardRoles.map((role) => (
              <option key={role}>{role}</option>
            ))}
          </Select>
        </div>
        <button
          type="submit"
          disabled={saving}
          className={cn(homeButtonClass, "min-h-11 cursor-pointer disabled:opacity-60")}
        >
          {saving ? "Adding…" : "Add member"}
        </button>
      </div>
      {error ? (
        <p
          id="add-person-error"
          role="alert"
          className="mt-3 text-sm font-semibold text-destructive"
        >
          {error}
        </p>
      ) : null}
    </form>
  );
}

function confirmRemoval(person: DashboardPerson) {
  const sure = window.confirm(
    `Remove ${person.name} from the team?\n\nThey can no longer open the dashboard. Their tasks and updates stay.`,
  );
  if (sure) dashboardActions.removePerson(person);
}

/** People who asked to be let in. Nobody gets an account until an admin approves them here. */
function AccessRequests() {
  const { requests } = useDashboard();
  const [approving, setApproving] = useState<number | null>(null);
  if (requests.length === 0) return null;

  async function approve({ id, name, email }: DashboardRequest) {
    setApproving(id);
    await dashboardActions.addPerson({ name, email, role: "Member" });
    setApproving(null);
  }

  return (
    <section aria-labelledby="requests-title" className="mb-6 sm:mb-10">
      <h2 id="requests-title" className={dashboardSmallHeadingClass}>
        Waiting for your approval
      </h2>
      <p className="mt-1 text-sm text-home-muted sm:text-base">
        Approve only people you know, at an email you recognise. They join as members; then choose
        their role and projects below.
      </p>
      <ul className="mt-4 grid gap-3">
        {requests.map((request) => (
          <li
            key={request.id}
            className={cn(
              dashboardCardClass,
              "flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-status-ongoing-fg/40 p-4 sm:px-5",
            )}
          >
            <div className="min-w-0">
              <h3 className="text-lg leading-snug font-semibold break-words sm:text-xl">
                {request.name}
              </h3>
              <p className="text-sm break-all">{request.email}</p>
              <p className="text-sm text-home-muted">Asked on {formatLongDate(request.date)}</p>
            </div>
            <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto">
              <button
                type="button"
                aria-label={`Approve ${request.name}`}
                disabled={approving !== null}
                onClick={() => approve(request)}
                className={cn(homeButtonClass, "min-h-11 cursor-pointer disabled:opacity-60")}
              >
                {approving === request.id ? "Approving…" : "Approve"}
              </button>
              <button
                type="button"
                aria-label={`Decline ${request.name}`}
                disabled={approving !== null}
                onClick={() => dashboardActions.declineRequest(request)}
                className={cn(removeButtonClass, "max-sm:w-full")}
              >
                Decline
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * One person. On laptops everything is in one row; on phones it is a short line that opens when
 * tapped, so the whole team fits on a screen or two.
 */
function PersonCard({ person }: { person: DashboardPerson }) {
  const { me, allProjects } = useDashboard();
  const [open, setOpen] = useState(false);
  const isMe = person.id === me.id;
  const count = allProjects.filter(({ slug }) => person.projects.includes(slug)).length;
  const reach =
    person.role === "Admin"
      ? "every project"
      : count === 0
        ? "no projects yet"
        : `${count} ${count === 1 ? "project" : "projects"}`;
  const closedOnPhones = !open && "max-lg:hidden";

  return (
    <li
      className={cn(
        dashboardCardClass,
        "grid items-center gap-x-6 gap-y-3 p-3 sm:px-5 lg:grid-cols-[18rem_minmax(0,1fr)_auto] lg:p-4",
      )}
    >
      <div className="relative flex min-w-0 items-center gap-3">
        <Avatar person={person} className="size-11 text-base lg:size-12 lg:text-lg" />
        <div className="min-w-0 flex-1">
          <h2 className="text-lg leading-snug font-semibold break-words sm:text-xl">
            {person.name}
          </h2>
          <p className="text-sm text-home-muted lg:hidden">
            {person.role} · {reach}
          </p>
        </div>
        {isMe ? null : (
          // Covers the whole line, so it can be tapped anywhere.
          <button
            type="button"
            aria-label={`Change ${person.name}’s role and projects`}
            aria-expanded={open}
            aria-controls={`person-${person.id}-projects person-${person.id}-role`}
            onClick={() => setOpen(!open)}
            className="absolute inset-0 flex cursor-pointer items-center justify-end rounded-lg pr-1 lg:hidden"
          >
            <ChevronDown
              aria-hidden
              className={cn("size-5 text-home-muted transition-transform", open && "rotate-180")}
            />
          </button>
        )}
      </div>

      <div
        id={`person-${person.id}-projects`}
        className={cn("max-lg:border-t max-lg:border-home-line max-lg:pt-3", closedOnPhones)}
      >
        {person.role === "Admin" ? (
          <p className="text-home-muted">Opens every project</p>
        ) : (
          <fieldset className="flex flex-wrap gap-2 lg:gap-x-5 lg:gap-y-0">
            <legend className="sr-only">Projects {person.name} can open</legend>
            {allProjects.map((project) => (
              <label
                key={project.slug}
                className="flex min-h-11 cursor-pointer items-center gap-2 text-sm max-lg:rounded-full max-lg:border max-lg:border-home-ink/20 max-lg:pr-4 max-lg:pl-3 max-lg:has-checked:border-home-accent max-lg:has-checked:bg-[#4caf50]/15 max-lg:has-checked:font-semibold"
              >
                <input
                  type="checkbox"
                  name={`access-${person.id}-${project.slug}`}
                  checked={person.projects.includes(project.slug)}
                  onChange={(event) =>
                    dashboardActions.setAccess(person.id, project.slug, event.target.checked)
                  }
                  className="size-5 cursor-pointer accent-[#2e7d32]"
                />
                {project.name}
              </label>
            ))}
          </fieldset>
        )}
      </div>

      <div id={`person-${person.id}-role`} className={cn(closedOnPhones)}>
        {isMe ? (
          <p className="font-semibold">{person.role}</p>
        ) : (
          <div className="flex items-center gap-2">
            <Select
              name={`role-${person.id}`}
              aria-label={`Role of ${person.name}`}
              value={person.role}
              onChange={(event) =>
                dashboardActions.setRole(person, event.target.value as DashboardRole)
              }
              className={cn(dashboardFieldClass, "max-lg:flex-1 lg:w-32")}
            >
              {dashboardRoles.map((role) => (
                <option key={role}>{role}</option>
              ))}
            </Select>
            <button
              type="button"
              aria-label={`Remove ${person.name}`}
              onClick={() => confirmRemoval(person)}
              className={removeButtonClass}
            >
              Remove
            </button>
          </div>
        )}
      </div>
    </li>
  );
}

/** /dashboard/team: who is on the team and which projects each person can open. Admins only. */
export function DashboardTeam() {
  const { people, isAdmin } = useDashboard();

  if (!isAdmin) {
    return (
      <DashboardHero title="Team">
        <p className="mt-4 text-lg">Only admins can manage the team.</p>
      </DashboardHero>
    );
  }

  return (
    <>
      <DashboardHero title="Team">
        <p className="mt-2 sm:mt-3 sm:text-lg">
          Choose each person’s role and projects. Leads can also add tasks in their projects.
        </p>
      </DashboardHero>
      <div className={cn(homeContainerClass, "py-6 sm:py-10")}>
        <AccessRequests />
        <ul className="grid gap-2 lg:gap-3">
          {people.map((person) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </ul>
        <AddPersonForm />
      </div>
    </>
  );
}
