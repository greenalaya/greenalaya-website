import type { Page } from "@playwright/test";

/**
 * A stand-in for the dashboard's Supabase, kept in memory, so the tests never touch real data or
 * send real emails. It copies just enough of the rules in supabase/phase13-dashboard.sql for the
 * pages to behave; the database's own rules are what protect the real data.
 */

type Row = Record<string, string | number | null>;

const junkiri = "junkiri-fireflies-of-pokhara-valley";
const moths = "moths-of-bagmati-province";
const chinari = "chinari-ai-wildlife-classification";

const base64 = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");

const tokenFor = (email: string) =>
  [{ alg: "HS256" }, { sub: `user-${email}`, email, exp: 4102444800 }]
    .map(base64)
    .concat("signature")
    .join(".");

export async function fakeSupabase(page: Page) {
  const tables: Record<string, Row[]> = {
    people: [
      { id: 1, name: "Asha Admin", role: "Admin" },
      { id: 2, name: "Maya Member", role: "Member" },
    ],
    logins: [
      { person_id: 1, email: "admin@example.org" },
      { person_id: 2, email: "member@example.org" },
    ],
    access: [
      { person_id: 2, project: junkiri },
      { person_id: 2, project: moths },
    ],
    tasks: [
      { id: 1, project: junkiri, title: "Choose survey sites", person_id: 2, due: "2026-12-01", status: "Done" }, // prettier-ignore
      { id: 2, project: junkiri, title: "Enter survey records", person_id: 2, due: "2026-12-20", status: "In progress" }, // prettier-ignore
      { id: 3, project: chinari, title: "Apply for permit", person_id: 1, due: "2030-01-10", status: "To do" }, // prettier-ignore
    ],
    requests: [],
    photos: [],
    projects: [],
    hidden: [],
    updates: [
      { id: 1, project: junkiri, text: "Training finished.", author_name: "Maya Member", posted_on: "2026-12-30" }, // prettier-ignore
      { id: 2, project: chinari, text: "Permit papers sent.", author_name: "Asha Admin", posted_on: "2026-12-31" }, // prettier-ignore
    ],
  };
  const state = {
    tables,
    /** Emails a sign-in link was sent to. */
    links: [] as string[],
    /** Set to make every save fail, as when the internet drops. */
    failSaves: false,
    /** Set to act as if the SQL file has not been run. */
    noTables: false,
    /** Set to act as if the SQL file was last run before projects could be added. */
    noProjectsTable: false,
    signedInAs: "",
    /** Passwords chosen so far, by email. */
    passwords: {} as Record<string, string>,
  };

  const me = () => tables.logins.find(({ email }) => email === state.signedInAs)?.person_id ?? null;
  const isAdmin = () => tables.people.some(({ id, role }) => id === me() && role === "Admin");
  const visible = (name: string, row: Row) => {
    if (me() === null) return false;
    if (isAdmin() || name === "people" || name === "photos" || name === "hidden") return true;
    if (name === "logins" || name === "requests") return false;
    const onProject = tables.access.some(
      (entry) => entry.person_id === me() && entry.project === (row.project ?? row.slug),
    );
    const isLead = tables.people.some(({ id, role }) => id === me() && role === "Lead");
    if (name === "access") return row.person_id === me() || (isLead && onProject);
    return onProject;
  };
  const nextId = (name: string) => Math.max(0, ...tables[name].map(({ id }) => Number(id))) + 1;

  await page.route(/\/(auth|rest)\/v1\//, async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname.replace(/^.*\/v1\//, "");
    const method = request.method();
    const body = request.postData() ? request.postDataJSON() : {};
    const reply = (json: unknown, status = 200) =>
      route.fulfill({ status, json, headers: { "access-control-allow-origin": "*" } });

    if (path === "otp") {
      if (!tables.logins.some(({ email }) => email === body.email)) {
        return reply({ code: "unexpected_failure", msg: "Database error saving new user" }, 500);
      }
      state.links.push(body.email);
      return reply({});
    }
    if (path === "token") {
      if (!body.password || state.passwords[body.email] !== body.password) {
        return reply({ code: "invalid_credentials", msg: "Invalid login credentials" }, 400);
      }
      state.signedInAs = body.email;
      const user = { id: `user-${body.email}`, aud: "authenticated", email: body.email };
      const access_token = tokenFor(body.email);
      return reply({ access_token, refresh_token: "test", expires_in: 3600, token_type: "bearer", user }); // prettier-ignore
    }
    if (path === "user" && method === "PUT") state.passwords[state.signedInAs] = body.password;
    if (path === "user") {
      return reply({
        id: `user-${state.signedInAs}`,
        aud: "authenticated",
        email: state.signedInAs,
      });
    }
    if (path === "logout") return reply({});
    if (state.noTables) return reply({ code: "PGRST205", message: "No such table" }, 404);
    if (state.noProjectsTable && /_(projects|hidden)$/.test(path)) {
      return reply({ code: "PGRST205", message: "No such table" }, 404);
    }
    if (path === "rpc/dashboard_person_id") return reply(me());
    if (path === "rpc/dashboard_needs_password") {
      return reply(me() !== null && !state.passwords[state.signedInAs]);
    }
    if (path === "rpc/dashboard_password_saved") return reply(null);
    if (path === "rpc/dashboard_request_access") {
      tables.requests.push({
        id: nextId("requests"),
        name: body.person_name,
        email: body.person_email,
        requested_on: "2027-01-02",
      });
      return reply(null);
    }
    if (method !== "GET" && state.failSaves) return reply({ message: "offline" }, 503);
    if (path === "rpc/dashboard_set_photo") {
      tables.photos = tables.photos.filter(({ person_id }) => person_id !== me());
      if (body.new_photo) tables.photos.push({ person_id: me(), photo: body.new_photo });
      return reply(null);
    }
    if (path === "rpc/dashboard_remove_project") {
      tables.projects = tables.projects.filter(({ slug }) => slug !== body.project_slug);
      for (const name of ["tasks", "updates", "access"]) {
        tables[name] = tables[name].filter(({ project }) => project !== body.project_slug);
      }
      return reply(null);
    }
    if (path === "rpc/dashboard_add_person") {
      const id = nextId("people");
      tables.people.push({ id, name: body.person_name, role: body.person_role });
      tables.logins.push({ person_id: id, email: body.person_email });
      tables.requests = tables.requests.filter(({ email }) => email !== body.person_email);
      return reply(id);
    }

    const name = path.replace("dashboard_", "");
    if (!tables[name]) return route.abort();
    const filters = [...url.searchParams].filter(([, value]) => value.startsWith("eq."));
    const matches = (row: Row) =>
      visible(name, row) && filters.every(([key, value]) => `eq.${row[key]}` === value);

    if (method === "GET") return reply(tables[name].filter(matches).reverse());
    if (method === "POST") {
      const row: Row = { id: nextId(name), ...body };
      if (name === "tasks") row.status = "To do";
      if (name === "projects") row.slug = `added/${row.id}`;
      if (name === "updates") {
        row.author_name = tables.people.find(({ id }) => id === me())?.name ?? null;
        row.posted_on = "2027-01-02";
      }
      tables[name].push(row);
      return reply([row], 201);
    }
    const changed = tables[name].filter(matches);
    if (method === "PATCH") changed.forEach((row) => Object.assign(row, body));
    if (method === "DELETE") {
      tables[name] = tables[name].filter((row) => !changed.includes(row));
      if (name === "people") {
        const gone = changed.map(({ id }) => id);
        tables.logins = tables.logins.filter(({ person_id }) => !gone.includes(person_id));
      }
    }
    return reply(changed);
  });

  return {
    state,
    /** Signs in with an email and password, as most visits do. */
    signIn: async (email: string) => {
      state.passwords[email] = "a good long password";
      await page.goto("/dashboard");
      await page.getByLabel("Email", { exact: true }).fill(email);
      await page.getByLabel("Password", { exact: true }).fill("a good long password");
      await page.getByRole("button", { name: "Sign in" }).click();
    },
    /** Opens the dashboard the way the link in the email does. */
    openLink: async (email: string, path = "/dashboard") => {
      state.signedInAs = email;
      await page.goto(
        `${path}#access_token=${tokenFor(email)}&refresh_token=test&expires_in=3600&token_type=bearer&type=magiclink`,
      );
    },
  };
}
