/** Shared shapes for the team dashboard (/dashboard); the tables are in supabase/phase13-dashboard.sql. */

/** An admin can do everything; a lead is a member who can also add tasks in their projects. */
export const dashboardRoles = ["Member", "Lead", "Admin"] as const;
export type DashboardRole = (typeof dashboardRoles)[number];

export type DashboardPerson = {
  id: number;
  name: string;
  role: DashboardRole;
  /** Only admins receive these. */
  email: string | null;
  /** Their photo as a small data: image. */
  photo: string | null;
  /** Slugs of the projects a member can open. Admins open every project. */
  projects: string[];
};

export const taskStatuses = ["To do", "In progress", "Done"] as const;
export type TaskStatus = (typeof taskStatuses)[number];

export type DashboardTask = {
  id: number;
  project: string;
  title: string;
  personId: number | null;
  /** YYYY-MM-DD */
  due: string;
  status: TaskStatus;
};

export type DashboardUpdate = {
  id: number;
  project: string;
  text: string;
  author: string;
  /** YYYY-MM-DD */
  date: string;
};

/** Someone waiting for an admin to let them in. */
export type DashboardRequest = {
  id: number;
  name: string;
  email: string;
  /** YYYY-MM-DD */
  date: string;
};

/** A project an admin added in the dashboard; the others come from the website. */
export type DashboardAddedProject = { slug: string; name: string; summary: string };

export type DashboardData = {
  addedProjects: DashboardAddedProject[];
  /** Slugs of the website's projects that an admin took off the dashboard. */
  hidden: string[];
  people: DashboardPerson[];
  tasks: DashboardTask[];
  updates: DashboardUpdate[];
  /** Only admins receive these. */
  requests: DashboardRequest[];
};

/** Short names for buttons and small print, where the full project title is too long. */
export const dashboardProjectNames: Record<string, string> = {
  "junkiri-fireflies-of-pokhara-valley": "Junkiri",
  "moths-of-bagmati-province": "Moonlight Dancer",
  "chinari-ai-wildlife-classification": "Chinari",
};
