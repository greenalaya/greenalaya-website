import { expect, test, type Page } from "@playwright/test";
import { fakeSupabase } from "./fake-supabase";

/** The team dashboard, against a stand-in for its database (see fake-supabase.ts). */

const junkiri = "/dashboard/projects/junkiri-fireflies-of-pokhara-valley";
const chinari = "/dashboard/projects/chinari-ai-wildlife-classification";

const projectsTitle = (page: Page) =>
  page.getByRole("heading", { level: 1, name: "Our projects", exact: true });

// The site's footer has a "Team" link too, so look in the dashboard's own menu.
const profileButton = (page: Page) => page.getByRole("button", { name: /^Your profile/ });
const signOut = async (page: Page) => {
  await profileButton(page).click();
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/signin$/);
};
/** On phones a person's role and projects are behind a tap on their line. */
const openPerson = async (page: Page, name: string) => {
  await expect(page.getByRole("heading", { name })).toBeVisible();
  const line = page.getByRole("button", { name: `Change ${name}’s role and projects` });
  if (await line.isVisible()) await line.click();
};
const teamLink = (page: Page) =>
  page.getByRole("navigation", { name: "Dashboard" }).getByRole("link", { name: "Team" });

const projectCards = (page: Page) =>
  page
    .getByRole("region", { name: "Projects" })
    .getByRole("listitem")
    .filter({ has: page.getByRole("link") });

test("dashboard is hidden from search engines and public pages", async ({ page, request }) => {
  await fakeSupabase(page);
  for (const path of ["/dashboard", "/dashboard/team", junkiri]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
    await expect(page.getByRole("heading", { name: "Team sign-in" })).toBeVisible();
  }
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("/dashboard");
  await page.goto("/");
  await expect(page.locator('a[href^="/dashboard"]')).toHaveCount(0);
  expect((await request.get("/dashboard/projects/no-such-project")).status()).toBe(404);
});

test("dashboard: ask for access, get approved, choose a password, sign in", async ({ page }) => {
  const db = await fakeSupabase(page);
  const email = page.getByLabel("Email", { exact: true });
  await page.goto("/dashboard");
  await page.getByRole("button", { name: "Request access" }).click();
  await page.getByLabel("Full name").fill("Rita New");
  await email.fill("rita@example.org");
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByRole("heading", { name: "Request sent" })).toBeVisible();

  // Until an admin approves, asking for a link gives the usual answer but sends nothing.
  await page.getByRole("button", { name: "Back to sign-in" }).click();
  await page.getByRole("button", { name: "First time or forgot password?" }).click();
  await email.fill("rita@example.org");
  await page.getByRole("button", { name: "Email me a link" }).click();
  await expect(page.getByRole("heading", { name: "Check your email" })).toBeVisible();
  expect(db.state.links).toEqual([]);

  await db.signIn("admin@example.org");
  await expect(teamLink(page)).toContainText("1 waiting");
  await teamLink(page).click();
  await page.getByRole("button", { name: "Approve Rita New" }).click();
  await expect(page.getByText("Rita New added. We emailed them a link")).toBeVisible();
  await openPerson(page, "Rita New");
  await expect(page.getByRole("button", { name: "Remove Rita New" })).toBeVisible();
  await expect(teamLink(page)).not.toContainText("waiting");
  expect(db.state.links).toEqual(["rita@example.org"]);
  await signOut(page);
  await expect(page.getByRole("heading", { name: "Team sign-in" })).toBeVisible();

  await page.goto("/");
  await db.openLink("rita@example.org");
  await page.getByLabel("New password", { exact: true }).fill("three green birds");
  await page.getByLabel("New password again").fill("three green bird");
  await page.getByRole("button", { name: "Save password" }).click();
  await expect(page.getByText("The two passwords don’t match.")).toBeVisible();
  await page.getByLabel("New password again").fill("three green birds");
  await page.getByRole("button", { name: "Save password" }).click();
  await expect(page.getByText("You have no projects yet.")).toBeVisible();

  await signOut(page);
  await email.fill("rita@example.org");
  await page.getByLabel("Password", { exact: true }).fill("wrong password");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText("That email or password isn’t right.")).toBeVisible();
  await page.getByLabel("Password", { exact: true }).fill("three green birds");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(projectsTitle(page)).toBeVisible();
});

test("dashboard admin declines a request", async ({ page }) => {
  const db = await fakeSupabase(page);
  db.state.tables.requests.push({ id: 1, name: "Stranger", email: "s@example.org", requested_on: "2027-01-02" }); // prettier-ignore
  await db.signIn("admin@example.org");
  await teamLink(page).click();
  await page.getByRole("button", { name: "Decline Stranger" }).click();
  await expect(page.getByText("Waiting for your approval")).toHaveCount(0);
  expect(db.state.tables.logins).toHaveLength(2);
});

test("dashboard explains a used or expired link", async ({ page }) => {
  await fakeSupabase(page);
  await page.goto("/dashboard#error=access_denied&error_code=otp_expired");
  await expect(page.getByText("That link has expired or was already used.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Email me a link" })).toBeVisible();
});

test("dashboard sign-in lasts until signing out", async ({ page }) => {
  const db = await fakeSupabase(page);
  await db.signIn("member@example.org");
  await expect(projectsTitle(page)).toBeVisible();
  await page.reload();
  await expect(projectsTitle(page)).toBeVisible();
  await signOut(page);
  await expect(page.getByRole("heading", { name: "Team sign-in" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Team sign-in" })).toBeVisible();
});

test("dashboard says when its database is not set up, then opens once it is", async ({ page }) => {
  const db = await fakeSupabase(page);
  db.state.noTables = true;
  await db.signIn("admin@example.org");
  await expect(page.getByRole("heading", { name: "The database isn’t set up yet" })).toBeVisible();
  db.state.noTables = false;
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(projectsTitle(page)).toBeVisible();
});

test("dashboard turns away someone who is not on the team", async ({ page }) => {
  const db = await fakeSupabase(page);
  await db.openLink("former@example.org");
  await expect(page.getByRole("heading", { name: "You’re not on the team list" })).toBeVisible();
});

test("dashboard admin moves a task, undoes it, adds a task and posts an update", async ({
  page,
}) => {
  const db = await fakeSupabase(page);
  await db.signIn("admin@example.org");
  // An admin opens every project, without being given access to each.
  await expect(projectCards(page).filter({ hasText: "Chinari" })).toBeVisible();
  await projectCards(page).filter({ hasText: "Junkiri" }).getByRole("link").click();
  await expect(page.getByText("1 of 2 tasks done")).toBeVisible();

  await page.getByLabel("Status of “Enter survey records”").selectOption("Done");
  await expect(page.getByText("2 of 2 tasks done")).toBeVisible();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByText("1 of 2 tasks done")).toBeVisible();
  await expect.poll(() => db.state.tables.tasks[1].status).toBe("In progress");

  await page.getByLabel("Task", { exact: true }).fill("Return the lamps");
  await page.getByLabel("Due date").fill("2030-03-01");
  await page.getByRole("button", { name: "Add task" }).click();
  await expect(page.getByText("1 of 3 tasks done")).toBeVisible();

  const box = page.getByLabel("What was done");
  await box.fill("<b>Lamps</b> are back.");
  db.state.failSaves = true;
  await page.getByRole("button", { name: "Post update" }).click();
  await expect(page.getByText("That didn’t save.")).toBeVisible();
  await expect(box).toHaveValue("<b>Lamps</b> are back.");
  db.state.failSaves = false;
  await page.getByRole("button", { name: "Post update" }).click();
  await expect(box).toHaveValue("");
  await page.reload();
  await expect(page.getByText("<b>Lamps</b> are back.")).toBeVisible();
});

test("dashboard admin adds, limits and removes team members", async ({ page }) => {
  const db = await fakeSupabase(page);
  await db.signIn("admin@example.org");
  await teamLink(page).click();
  await expect(page.getByRole("heading", { name: "Maya Member" })).toBeVisible();
  // Names only: emails stay off the team list.
  await expect(page.getByText("member@example.org")).toHaveCount(0);

  await openPerson(page, "Maya Member");
  await page
    .getByRole("group", { name: "Projects Maya Member can open" })
    .getByLabel("Moonlight Dancer")
    .uncheck();
  await expect.poll(() => db.state.tables.access.length).toBe(1);

  await page.getByLabel("Name", { exact: true }).fill("New volunteer");
  await page.getByLabel("Email", { exact: true }).fill("Member@example.org");
  await page.getByRole("button", { name: "Add member" }).click();
  await expect(page.getByText("Maya Member already uses this email.")).toBeVisible();
  await page.getByLabel("Email", { exact: true }).fill("new@example.org");
  await page.getByRole("button", { name: "Add member" }).click();
  const remove = page.getByRole("button", { name: "Remove New volunteer" });
  await openPerson(page, "New volunteer");
  await expect(remove).toBeVisible();
  await expect(page.getByRole("button", { name: "Remove Asha Admin" })).toHaveCount(0);

  page.once("dialog", (dialog) => dialog.dismiss());
  await remove.click();
  await expect(remove).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await remove.click();
  await expect(remove).toHaveCount(0);
});

test("dashboard members see only their own projects", async ({ page }) => {
  const db = await fakeSupabase(page);
  await db.signIn("member@example.org");
  await expect(projectCards(page)).toHaveCount(2);
  await expect(teamLink(page)).toHaveCount(0);
  await expect(page.getByText("Permit papers sent.")).toHaveCount(0);

  await page.goto(chinari);
  await expect(page.getByRole("heading", { name: "You can’t open this project" })).toBeVisible();
  await page.goto("/dashboard/team");
  await expect(page.getByText("Only admins can manage the team.")).toBeVisible();
  await page.goto(junkiri);
  await expect(page.getByRole("button", { name: "Post update" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Add task" })).toHaveCount(0);
});

test("dashboard profile shows who is signed in, closes, and emails a password link", async ({
  page,
}) => {
  const db = await fakeSupabase(page);
  await db.signIn("member@example.org");
  const profile = page.getByRole("region", { name: "Your profile" });
  await expect(profileButton(page)).toBeVisible();
  await expect(profile).toBeHidden();

  await profileButton(page).click();
  await expect(profile).toContainText("member@example.org");
  await expect(profile.getByText("Member", { exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(profile).toBeHidden();
  await expect(profileButton(page)).toBeFocused();

  await profileButton(page).click();
  await page.mouse.click(5, 600); // beside the panel
  await expect(profile).toBeHidden();

  await profileButton(page).click();
  await page.getByRole("button", { name: "Change password" }).click();
  await expect(page.getByText("We emailed you a link to choose a new password.")).toBeVisible();
  expect(db.state.links).toEqual(["member@example.org"]);
});

test("dashboard profile photo is shrunk, shown, kept and removed", async ({ page }) => {
  const db = await fakeSupabase(page);
  await db.signIn("member@example.org");
  await profileButton(page).click();
  const file = page.getByLabel("Profile photo");
  await file.setInputFiles({
    name: "notes.png",
    mimeType: "image/png",
    buffer: Buffer.from("not a picture"),
  });
  await expect(page.getByText("That photo couldn’t be opened.")).toBeVisible();
  expect(db.state.tables.photos).toHaveLength(0);

  await file.setInputFiles("public/images/team/nabin-sapkota.jpg");
  await expect(page.getByText("Photo saved")).toBeVisible();
  const saved = String(db.state.tables.photos[0].photo);
  expect(saved).toMatch(/^data:image\/jpeg;base64,/);
  expect(saved.length).toBeLessThan(120000);
  const photo = profileButton(page).locator("img");
  await expect(photo).toBeVisible();
  await page.reload();
  await expect(photo).toBeVisible();

  await profileButton(page).click();
  await page.getByRole("button", { name: "Remove photo" }).click();
  await expect(photo).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Add a photo" })).toBeVisible();
});

test("dashboard admin changes someone's role, and can undo it", async ({ page }) => {
  const db = await fakeSupabase(page);
  await db.signIn("admin@example.org");
  await teamLink(page).click();
  await expect(page.getByLabel("Role of Asha Admin")).toHaveCount(0);
  const role = page.getByLabel("Role of Maya Member");
  await openPerson(page, "Maya Member");
  await role.selectOption("Lead");
  await expect(page.getByText("Maya Member is now Lead")).toBeVisible();
  expect(db.state.tables.people[1].role).toBe("Lead");
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(role).toHaveValue("Member");
});

test("dashboard leads add tasks for people on their own projects", async ({ page }) => {
  const db = await fakeSupabase(page);
  const { people, access } = db.state.tables;
  people[1].role = "Lead";
  people.push(
    { id: 3, name: "Ravi On", role: "Member" },
    { id: 4, name: "Sita Off", role: "Member" },
  );
  access.push({ person_id: 3, project: access[0].project }, { person_id: 4, project: "other" });
  await db.signIn("member@example.org");
  await expect(projectsTitle(page)).toBeVisible();
  await expect(teamLink(page)).toHaveCount(0);

  await page.goto(junkiri);
  const person = page.getByLabel("Person", { exact: true });
  await expect(person.locator("option")).toHaveText(["Ravi On", "Maya Member", "Asha Admin"]);
  await page.getByLabel("Task", { exact: true }).fill("Charge the lamps");
  await person.selectOption("Ravi On");
  await page.getByLabel("Due date").fill("2030-02-01");
  await page.getByRole("button", { name: "Add task" }).click();
  await expect(page.getByRole("heading", { name: "Charge the lamps" })).toBeVisible();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByRole("heading", { name: "Charge the lamps" })).toHaveCount(0);
});

test("dashboard admin removes a task and an update; members can't", async ({ page }) => {
  const db = await fakeSupabase(page);
  await db.signIn("admin@example.org");
  await expect(projectsTitle(page)).toBeVisible();
  await page.goto(junkiri);
  const removeTask = page.getByRole("button", { name: "Remove task “Enter survey records”" });
  page.once("dialog", (dialog) => dialog.dismiss());
  await removeTask.click();
  await expect(removeTask).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await removeTask.click();
  await expect(page.getByText("Task removed")).toBeVisible();
  await expect(removeTask).toHaveCount(0);
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: /^Remove update by Maya Member/ }).click();
  await expect(page.getByText("No updates yet.")).toBeVisible();
  expect(db.state.tables.tasks).toHaveLength(2);
  expect(db.state.tables.updates).toHaveLength(1);

  await signOut(page);
  await db.signIn("member@example.org");
  await expect(projectsTitle(page)).toBeVisible();
  await page.goto(junkiri);
  await expect(page.getByRole("heading", { name: "Choose survey sites" })).toBeVisible();
  await expect(page.getByRole("button", { name: /^Remove/ })).toHaveCount(0);
});

test("dashboard sends signed-out people to /signin, then to the page they asked for", async ({
  page,
}) => {
  const db = await fakeSupabase(page);
  db.state.passwords["member@example.org"] = "a good long password";
  const signIn = async () => {
    await page.getByLabel("Email", { exact: true }).fill("member@example.org");
    await page.getByLabel("Password", { exact: true }).fill("a good long password");
    await page.getByRole("button", { name: "Sign in" }).click();
  };
  await page.goto(junkiri);
  await expect(page).toHaveURL(/\/signin$/);
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  await signIn();
  await expect(page).toHaveURL(new RegExp(`${junkiri}$`));
  // Without internet, signing out says it didn't work.
  await page.route(/\/auth\/v1\/logout/, (route) => route.abort());
  await profileButton(page).click();
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page.getByText("You’re still signed in.")).toBeVisible();
  await page.unroute(/\/auth\/v1\/logout/);
  await page.keyboard.press("Escape");
  await signOut(page);
  await signIn();
  await expect(page).toHaveURL(/\/dashboard$/);
  // Already signed in: no form, straight to the dashboard.
  await page.goto("/signin");
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(projectsTitle(page)).toBeVisible();
});

test("dashboard admin adds a project, gives access to it, and removes it", async ({ page }) => {
  const db = await fakeSupabase(page);
  await db.signIn("admin@example.org");
  await expect(projectsTitle(page)).toBeVisible();
  const cards = await projectCards(page).count();
  await page.getByRole("button", { name: "Add a project" }).click();
  const name = page.getByLabel("Project name");
  await expect(name).toBeFocused();
  await name.fill("junkiri");
  const add = page.getByRole("button", { name: "Add project", exact: true });
  await add.click();
  await expect(page.getByText("There is already a project with this name.")).toBeVisible();
  await name.fill("River clean-up");
  await page.getByLabel("Short description (optional)").fill("With schools along the Seti.");
  await add.click();
  await expect(page.getByText("River clean-up added")).toBeVisible();
  await expect(projectCards(page)).toHaveCount(cards + 1);

  await teamLink(page).click();
  await openPerson(page, "Maya Member");
  await page
    .getByRole("group", { name: "Projects Maya Member can open" })
    .getByLabel("River clean-up")
    .check();
  await expect.poll(() => db.state.tables.access.at(-1)?.project).toBe("added/1");

  await page.goto("/dashboard/projects/added/1");
  await expect(page.getByText("With schools along the Seti.")).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Remove project" }).click();
  await expect(projectsTitle(page)).toBeVisible();
  await expect(projectCards(page)).toHaveCount(cards);
  expect(db.state.tables.access).toHaveLength(2);
});

test("dashboard admin takes a website project off the dashboard and puts it back", async ({
  page,
}) => {
  const db = await fakeSupabase(page);
  await db.signIn("admin@example.org");
  await expect(projectsTitle(page)).toBeVisible();
  const cards = await projectCards(page).count();
  const tasks = db.state.tables.tasks.length;
  await page.goto(junkiri);
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Remove project" }).click();
  await expect(projectsTitle(page)).toBeVisible();
  await expect(projectCards(page)).toHaveCount(cards - 1);
  await expect(page.getByText("Enter survey records")).toHaveCount(0);
  expect(db.state.tables.tasks).toHaveLength(tasks);

  await page.getByRole("button", { name: "Junkiri Put back" }).click();
  await expect(projectCards(page)).toHaveCount(cards);
  await expect(page.getByText("Removed from the dashboard")).toHaveCount(0);
  await expect(page.getByText("Enter survey records")).toBeVisible();
});

test("dashboard members can't add or remove projects", async ({ page }) => {
  const db = await fakeSupabase(page);
  await db.signIn("member@example.org");
  await expect(projectsTitle(page)).toBeVisible();
  await expect(page.getByRole("button", { name: "Add a project" })).toHaveCount(0);
  await page.goto(junkiri);
  await expect(page.getByRole("button", { name: "Post update" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Remove project" })).toHaveCount(0);
});

test("dashboard opens before its database can hold added projects, and says so", async ({
  page,
}) => {
  const db = await fakeSupabase(page);
  db.state.noProjectsTable = true;
  await db.signIn("admin@example.org");
  await expect(projectsTitle(page)).toBeVisible();
  await page.getByRole("button", { name: "Add a project" }).click();
  await page.getByLabel("Project name").fill("River clean-up");
  await page.getByRole("button", { name: "Add project", exact: true }).click();
  await expect(page.getByText("The database needs an update first.")).toBeVisible();
  await expect(page.getByLabel("Project name")).toHaveValue("River clean-up");
});

test("dashboard says so when signing out fails on an error screen", async ({ page }) => {
  const db = await fakeSupabase(page);
  db.state.noTables = true;
  await page.route("**/auth/v1/logout*", (route) => route.abort());
  await db.signIn("admin@example.org");
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page.getByText("You’re still signed in.")).toBeVisible();
});

test("dashboard hides tasks of a project that is no longer in it", async ({ page }) => {
  const db = await fakeSupabase(page);
  db.state.tables.tasks.push({ id: 9, project: "finished", title: "Old task", person_id: 1, due: "2026-12-01", status: "To do" }); // prettier-ignore
  await db.signIn("admin@example.org");
  await page.getByRole("link", { name: "My tasks" }).click();
  await expect(page.getByText("Apply for permit")).toBeVisible();
  await expect(page.getByText("Old task")).toHaveCount(0);
});

test("dashboard accepts access another admin has just given", async ({ page }) => {
  const db = await fakeSupabase(page);
  await db.signIn("admin@example.org");
  await teamLink(page).click();
  await openPerson(page, "Maya Member");
  await page.route("**/rest/v1/dashboard_access*", async (route) => {
    if (route.request().method() !== "POST") return route.fallback();
    db.state.tables.access.push(route.request().postDataJSON());
    await route.fulfill({
      status: 409,
      json: { code: "23505", message: "duplicate key" },
      headers: { "access-control-allow-origin": "*" },
    });
  });
  const box = page.getByRole("group", { name: /Maya Member/ }).getByLabel("Chinari");
  await box.check();
  await expect(page.getByText("Project access changed")).toBeVisible();
  await expect(box).toBeChecked();
});
