"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import type {
  DashboardAddedProject,
  DashboardData,
  DashboardPerson,
  DashboardRequest,
  DashboardRole,
  DashboardTask,
  DashboardUpdate,
  TaskStatus,
} from "@/lib/content/dashboard";
import { getBrowserClient, isBrowserClientConfigured } from "@/lib/supabase/browser";

/**
 * The dashboard's sign-in and data, kept in Supabase. Hiding a button here is only for a tidy
 * screen: who may read or change what is enforced by the database on every request
 * (supabase/phase13-dashboard.sql).
 */

type Notice = { message: string; undo?: () => Promise<boolean> };

type Snapshot = {
  status:
    | "loading"
    | "signed-out"
    | "choose-password"
    | "not-on-team"
    | "not-set-up"
    | "failed"
    | "ready";
  /** Why the sign-in link that was just opened didn't work, if it didn't. */
  linkProblem: boolean;
  email: string | null;
  personId: number | null;
  data: DashboardData;
  today: string;
  notice: Notice | null;
};

const noData: DashboardData = {
  addedProjects: [],
  hidden: [],
  people: [],
  tasks: [],
  updates: [],
  requests: [],
};

const initial: Snapshot = {
  status: "loading",
  linkProblem: false,
  email: null,
  personId: null,
  data: noData,
  today: "",
  notice: null,
};

const dayInNepal = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kathmandu",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

let snapshot = initial;
let started = false;
/** The signed-in account, to ignore answers that arrive after someone else signed in. */
let userId: string | null = null;
/** Came in by an emailed link, which is for choosing a password: the first one, or a new one. */
let cameByLink = false;
/** Goes up with every load and change, so an older answer never replaces newer data. */
let version = 0;
const listeners = new Set<() => void>();

function update(change: Partial<Snapshot>) {
  snapshot = { ...snapshot, ...change };
  listeners.forEach((listener) => listener());
}

/** Throws the database's error, so callers handle every failure in one place. */
async function rows<T>(query: PromiseLike<{ data: unknown; error: unknown }>): Promise<T> {
  const { data, error } = await query;
  if (error) throw error;
  return data as T;
}

/** For tables that came later than the others: without them, the rest still opens. */
function noneYet(error: { code?: string } | null): [] {
  if (error?.code === "PGRST205") return [];
  throw error;
}

async function load() {
  const loading = ++version;
  const db = getBrowserClient();
  try {
    const [
      personId,
      needsPassword,
      people,
      logins,
      photos,
      access,
      tasks,
      updates,
      requests,
      addedProjects,
      hidden,
    ] = await Promise.all([
      rows<number | null>(db.rpc("dashboard_person_id")),
      rows<boolean>(db.rpc("dashboard_needs_password")),
      rows<{ id: number; name: string; role: DashboardRole }[]>(
        db.from("dashboard_people").select("id, name, role").order("id"),
      ),
      rows<{ person_id: number; email: string }[]>(
        db.from("dashboard_logins").select("person_id, email"),
      ),
      rows<{ person_id: number; photo: string }[]>(
        db.from("dashboard_photos").select("person_id, photo"),
      ),
      rows<{ person_id: number; project: string }[]>(
        db.from("dashboard_access").select("person_id, project"),
      ),
      rows<(Omit<DashboardTask, "personId"> & { person_id: number | null })[]>(
        db
          .from("dashboard_tasks")
          .select("id, project, title, person_id, due, status")
          .order("id", { ascending: false }),
      ),
      rows<{ id: number; project: string; text: string; author_name: string; posted_on: string }[]>(
        db
          .from("dashboard_updates")
          .select("id, project, text, author_name, posted_on")
          .order("id", { ascending: false }),
      ),
      rows<{ id: number; name: string; email: string; requested_on: string }[]>(
        db.from("dashboard_requests").select("id, name, email, requested_on").order("id"),
      ),
      rows<DashboardAddedProject[]>(
        db
          .from("dashboard_projects")
          .select("slug, name, summary")
          .order("id", { ascending: false }),
      ).catch(noneYet),
      rows<{ project: string }[]>(db.from("dashboard_hidden").select("project")).catch(noneYet),
    ]);
    if (loading !== version) return;
    update({
      status:
        personId === null
          ? "not-on-team"
          : cameByLink || needsPassword
            ? "choose-password"
            : "ready",
      personId,
      today: dayInNepal.format(new Date()),
      data: {
        addedProjects,
        hidden: hidden.map(({ project }) => project),
        people: people.map((person) => ({
          ...person,
          email: logins.find((login) => login.person_id === person.id)?.email ?? null,
          photo: photos.find((entry) => entry.person_id === person.id)?.photo ?? null,
          projects: access
            .filter((entry) => entry.person_id === person.id)
            .map((entry) => entry.project),
        })),
        tasks: tasks.map(({ person_id, ...task }) => ({ ...task, personId: person_id })),
        updates: updates.map(({ author_name, posted_on, ...item }) => ({
          ...item,
          author: author_name,
          date: posted_on,
        })),
        requests: requests.map(({ requested_on, ...item }) => ({ ...item, date: requested_on })),
      },
    });
  } catch (error) {
    if (loading !== version) return;
    console.error("Dashboard: could not load", error);
    // Keep what is already on screen; only a first load that fails takes over the page.
    if (snapshot.status === "ready") {
      update({
        notice: { message: "Couldn’t refresh. Check your internet connection." },
      });
    } else {
      // PGRST205 and PGRST202: the tables or functions are not in the database yet.
      const { code } = (error ?? {}) as { code?: string };
      update({ status: code === "PGRST205" || code === "PGRST202" ? "not-set-up" : "failed" });
    }
  }
}

/** Runs once, when the first dashboard page opens in the browser. */
function start() {
  started = true;
  // An expired or already used link comes back with an error after the "#".
  const afterHash = new URLSearchParams(window.location.hash.slice(1));
  const linkProblem = afterHash.has("error");
  cameByLink = afterHash.has("access_token");
  if (linkProblem) {
    window.history.replaceState(window.history.state, "", window.location.pathname);
    update({ linkProblem });
  }

  if (!isBrowserClientConfigured()) {
    update({ status: "failed" });
    return;
  }
  getBrowserClient().auth.onAuthStateChange((event, session) => {
    if (!session) {
      userId = null;
      cameByLink = false;
      version++;
      update({ ...initial, status: "signed-out", linkProblem: snapshot.linkProblem });
      return;
    }
    if (event === "TOKEN_REFRESHED") return;
    if (session.user.id !== userId) {
      userId = session.user.id;
      update({ ...initial, email: session.user.email ?? null });
    }
    // Also runs when someone comes back to the tab, which brings in their colleagues' changes.
    // Supabase asks for its client not to be used inside this callback, so wait a moment.
    setTimeout(load, 0);
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!started) start();
  return () => {
    listeners.delete(listener);
  };
}

const problemText = (error: unknown) => {
  const { code } = (error ?? {}) as { code?: string };
  if (code === "23505") return "That name or email is already in use.";
  if (code === "PGRST205" || code === "PGRST202") {
    return "The database needs an update first. Run the latest dashboard script in Supabase.";
  }
  return "That didn’t save. Check your internet connection and try again.";
};

/** Saves a change, then reads everything again. Answers whether it was saved. */
async function save(
  message: string,
  write: () => Promise<Notice["undo"] | void>,
  preview?: (data: DashboardData) => DashboardData,
): Promise<boolean> {
  version++;
  if (preview) update({ data: preview(snapshot.data) });
  let saved = true;
  try {
    const undo = (await write()) ?? undefined;
    update({ notice: { message, undo } });
  } catch (error) {
    console.error("Dashboard: could not save", error);
    saved = false;
    update({ notice: { message: problemText(error) } });
  }
  await load();
  return saved;
}

/** For changes to one row: the database's rules answer "no" with zero rows, not an error. */
async function oneRow(query: PromiseLike<{ data: unknown; error: unknown }>) {
  const changed = await rows<{ id?: number }[]>(query);
  if (changed.length !== 1) throw new Error("Nothing was changed");
  return changed[0];
}

const table = (name: string) => getBrowserClient().from(`dashboard_${name}`);

async function removeRow(name: "tasks" | "updates" | "people" | "requests", id: number) {
  await oneRow(table(name).delete().eq("id", id).select("id"));
}

/** Adds or removes an entry. Already there, as when another admin just did the same, is fine. */
async function writeEntry(
  name: "access" | "hidden",
  entry: Record<string, unknown>,
  present: boolean,
) {
  const { error } = await (present ? table(name).insert(entry) : table(name).delete().match(entry));
  if (error && !(present && error.code === "23505")) throw error;
}

async function writeAccess(personId: number, project: string, allowed: boolean) {
  await writeEntry("access", { person_id: personId, project }, allowed);
}

async function writeRole(personId: number, role: DashboardRole) {
  await oneRow(table("people").update({ role }).eq("id", personId).select("id"));
}

async function writeStatus(id: number, status: TaskStatus) {
  await oneRow(table("tasks").update({ status }).eq("id", id).select("id"));
}

async function writeHidden(project: string, hide: boolean) {
  await writeEntry("hidden", { project }, hide);
}

const withStatus = (id: number, status: TaskStatus) => (data: DashboardData) => ({
  ...data,
  tasks: data.tasks.map((task) => (task.id === id ? { ...task, status } : task)),
});

const withAccess =
  (personId: number, project: string, allowed: boolean) => (data: DashboardData) => ({
    ...data,
    people: data.people.map((person) =>
      person.id === personId
        ? {
            ...person,
            projects: [
              ...person.projects.filter((slug) => slug !== project),
              ...(allowed ? [project] : []),
            ],
          }
        : person,
    ),
  });

export type SignInResult = "done" | "wrong" | "too-soon" | "weak" | "failed";

export const dashboardActions = {
  signIn: async (email: string, password: string): Promise<SignInResult> => {
    const { error } = await getBrowserClient().auth.signInWithPassword({ email, password });
    if (!error) return "done";
    if (error.status === 429) return "too-soon";
    if (error.status === 400) return "wrong";
    console.error("Dashboard: could not sign in", error);
    return "failed";
  },
  /** Asks the admin to be let in. The answer never says whether an email is already known. */
  requestAccess: async (name: string, email: string): Promise<SignInResult> => {
    const { error } = await getBrowserClient().rpc("dashboard_request_access", {
      person_name: name,
      person_email: email,
    });
    if (!error) return "done";
    console.error("Dashboard: could not send the request", error);
    return "failed";
  },
  /** Saves the password chosen after opening an emailed link, then opens the dashboard. */
  choosePassword: async (password: string): Promise<SignInResult> => {
    const db = getBrowserClient();
    const { error } = await db.auth.updateUser({ password });
    // "Same password" means it is already saved, as when only the next step failed before.
    if (error && error.code !== "same_password") {
      if (error.code === "weak_password") return "weak";
      console.error("Dashboard: could not save the password", error);
      return "failed";
    }
    const { error: recordError } = await db.rpc("dashboard_password_saved");
    if (recordError) {
      console.error("Dashboard: could not record the password", recordError);
      return "failed";
    }
    cameByLink = false;
    await load();
    return "done";
  },
  /**
   * Emails a link for choosing a password. Someone who isn't on the team gets the same answer,
   * but no email.
   */
  sendLink: async (email: string): Promise<SignInResult> => {
    const { error } = await getBrowserClient().auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/dashboard` },
    });
    // The database refused the account: not on the team list.
    if (!error || /saving new user/i.test(error.message)) return "done";
    if (error.status === 429) return "too-soon";
    console.error("Dashboard: could not send the link", error);
    return "failed";
  },
  /** By an emailed link, so that an unlocked computer isn't enough to change someone's password. */
  changePassword: async (email: string) => {
    const result = await dashboardActions.sendLink(email);
    const message = {
      done: "We emailed you a link to choose a new password.",
      "too-soon": "Too many emails just now. Wait a while, then try again.",
    }[result as string];
    update({
      notice: {
        message: message ?? "The email didn’t go. Check your internet connection and try again.",
      },
    });
  },
  /** On this device only. */
  signOut: async () => {
    const { error } = await getBrowserClient().auth.signOut({ scope: "local" });
    if (!error) return;
    // Say so: on a shared computer, someone could walk away thinking they had signed out.
    console.error("Dashboard: could not sign out", error);
    update({
      notice: {
        message: "You’re still signed in. Check your internet connection and try again.",
      },
    });
  },
  retry: () => {
    update({ status: "loading" });
    return load();
  },
  dismissNotice: () => update({ notice: null }),

  moveTask: (task: DashboardTask, status: TaskStatus) =>
    save(
      `Task moved to “${status}”`,
      async () => {
        await writeStatus(task.id, status);
        return () =>
          save(
            `Task moved back to “${task.status}”`,
            () => writeStatus(task.id, task.status),
            withStatus(task.id, task.status),
          );
      },
      withStatus(task.id, status),
    ),
  addTask: (task: Omit<DashboardTask, "id" | "status">) =>
    save("Task added", async () => {
      const { personId, ...rest } = task;
      const added = await oneRow(
        table("tasks")
          .insert({ ...rest, person_id: personId })
          .select("id"),
      );
      return () => save("Task removed", () => removeRow("tasks", added.id!));
    }),
  /** Admins only, as the database also checks. */
  removeTask: (task: DashboardTask) => save("Task removed", () => removeRow("tasks", task.id)),
  removeUpdate: (update: DashboardUpdate) =>
    save("Update removed", () => removeRow("updates", update.id)),
  postUpdate: (project: string, text: string) =>
    save("Update posted", async () => {
      const added = await oneRow(table("updates").insert({ project, text }).select("id"));
      return () => save("Update removed", () => removeRow("updates", added.id!));
    }),

  /** Admins only. Stays inside the dashboard; the public website doesn't change. */
  addProject: (project: { name: string; summary: string }) =>
    save(`${project.name} added`, async () => {
      await rows(table("projects").insert(project));
    }),
  /** One added here, with its tasks, updates and access. */
  removeProject: (project: DashboardProject) =>
    save(`${project.name} removed`, async () => {
      await rows(
        getBrowserClient().rpc("dashboard_remove_project", { project_slug: project.slug }),
      );
    }),

  /** One of the website's own: off the dashboard, with its tasks and updates kept. */
  hideProject: (project: DashboardProject) =>
    save(`${project.name} removed`, async () => {
      await writeHidden(project.slug, true);
      return () => dashboardActions.putBackProject(project);
    }),
  putBackProject: (project: DashboardProject): Promise<boolean> =>
    save(`${project.name} is back`, () => writeHidden(project.slug, false)),

  /** Also answers their request, if they made one, and emails them the link to get started. */
  addPerson: async (person: { name: string; email: string; role: DashboardRole }) => {
    const added = await save(`${person.name} added`, async () => {
      await rows(
        getBrowserClient().rpc("dashboard_add_person", {
          person_name: person.name,
          person_email: person.email,
          person_role: person.role,
        }),
      );
    });
    if (added) {
      const sent = (await dashboardActions.sendLink(person.email)) === "done";
      update({
        notice: {
          message: sent
            ? `${person.name} added. We emailed them a link to choose a password.`
            : `${person.name} added, but the email didn’t go. Ask them to use “First time or forgot password?”`,
        },
      });
    }
    return added;
  },
  declineRequest: (request: DashboardRequest) =>
    save(`Request from ${request.name} declined`, () => removeRow("requests", request.id)),
  /** Their tasks stay, shown as having no one; their updates keep their name. */
  removePerson: (person: DashboardPerson) =>
    save(`${person.name} removed`, () => removeRow("people", person.id)),
  setRole: (person: DashboardPerson, role: DashboardRole) =>
    save(`${person.name} is now ${role}`, async () => {
      await writeRole(person.id, role);
      return () =>
        save(`${person.name} is ${person.role} again`, () => writeRole(person.id, person.role));
    }),
  /** Your own photo only; null removes it. */
  setPhoto: (photo: string | null) =>
    save(photo ? "Photo saved" : "Photo removed", async () => {
      await rows(getBrowserClient().rpc("dashboard_set_photo", { new_photo: photo }));
    }),
  photoUnreadable: () =>
    update({
      notice: { message: "That photo couldn’t be opened. Choose a JPG or PNG." },
    }),
  setAccess: (personId: number, project: string, allowed: boolean) =>
    save(
      "Project access changed",
      async () => {
        await writeAccess(personId, project, allowed);
        return () =>
          save(
            "Project access changed back",
            () => writeAccess(personId, project, !allowed),
            withAccess(personId, project, !allowed),
          );
      },
      withAccess(personId, project, allowed),
    ),
};

/** The dashboard's state; "loading" while the server renders, since sign-in lives in the browser. */
export function useDashboardSnapshot(): Snapshot {
  return useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => initial,
  );
}

/** Where /signin goes next: the page someone first asked for, or the projects. */
export const afterSignIn = { path: "/dashboard" };

/** What a project's card and page need; built on the server from the site's own projects. */
export type DashboardProject = {
  slug: string;
  name: string;
  title: string;
  image: string | null;
  imageAlt: string;
  imageDark?: string;
  imagePosition?: string;
  isLogo: boolean;
  /** Added by an admin in the dashboard, so it can be removed there too. */
  isAdded?: boolean;
};

type DashboardSession = DashboardData & {
  me: DashboardPerson;
  isAdmin: boolean;
  today: string;
  /** Every project in the dashboard, and the ones this person can open. */
  allProjects: DashboardProject[];
  projects: DashboardProject[];
  /** The website's projects an admin took off the dashboard. */
  hiddenProjects: DashboardProject[];
};

export const DashboardSessionContext = createContext<DashboardSession | null>(null);

/** The signed-in person and what they can see. Only used inside DashboardShell. */
export function useDashboard(): DashboardSession {
  const session = useContext(DashboardSessionContext);
  if (!session) throw new Error("useDashboard must be used inside DashboardShell");
  return session;
}

export const canOpen = (person: DashboardPerson, slug: string) =>
  person.role === "Admin" || person.projects.includes(slug);

export const isOverdue = (task: DashboardTask, today: string) =>
  task.status !== "Done" && task.due < today;

export const byDueDate = (a: DashboardTask, b: DashboardTask) => a.due.localeCompare(b.due);
