@AGENTS.md

# Greenalaya Nepal website

The public website of Greenalaya Nepal, a Nepal conservation NGO (research, technology and green enterprise): https://www.greenalayanepal.org.np (the address without "www" redirects there). This folder is the whole site: pages, content, images and database scripts.

The user runs Greenalaya Nepal and is not a developer. Talk in plain language, give short updates, and use clickable file links.

This file applies to every session opened in `C:\Users\Acer\Desktop\Greenalaya Nepal\8. Website` or any folder inside it.

## Do this first on every task

1. Name the outcome in one line (e.g. "New project page for the firefly grant, with a news post").
2. Find which pages and files it touches using the "Where things live" and "Recipes" sections below.
3. Before writing Next.js code, read the matching guide in `node_modules/next/dist/docs/` (see AGENTS.md: this Next.js version differs from what you know).
4. Name the skills you will use in one line ("Using: web-design-guidelines, run"). Pick from the Skill catalog.
5. After the change, run the checks in "Verify before saying it works", then show the user the result (link to http://localhost:3000/... and what changed).

## Machine (pinned)

Windows 11 Home · 8 GB RAM · PowerShell (primary) and Git Bash · Node v26.12.1 · npm 11.20.0 · Python 3.14 as `python` (`python3` opens the Microsoft Store).

- Dev server: `npm run dev` → http://localhost:3000 (Turbopack). Run it in the background.
- When stopping the dev server, also check port 3000: a leftover `node … next\dist\server\lib\start-server.js` can keep running. Check with `netstat -ano | grep :3000`, confirm the command line, then stop that process.
- Stop the dev server before `npm run build` and start it again afterwards.

## Stack

Next.js 16.4.6 (App Router, Turbopack) · React 19.2 · TypeScript · Tailwind CSS v4 · Supabase (Postgres + Storage) · next-themes (light/dark) · lucide-react icons · framer-motion · Leaflet maps · PDF.js (phone PDF previews) · Resend email (contact and membership forms) · Playwright (end-to-end tests and screenshots) · Prettier + ESLint.

Hosting: Vercel (project `greenalaya`). Code: GitHub `greenalaya/greenalaya-website`, branch `master`. Pushing publishes work, so push only when the user asks.

## Where things live

| What                                                        | Where                                                                                             |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Pages (routes)                                              | `app/` (`app/projects/[slug]`, `app/news/[slug]`, `app/blog/[slug]`, `app/labs`, `app/about`, …)  |
| Site-wide header and footer                                 | `app/layout.tsx` → `components/site-header.tsx`, `components/site-footer.tsx`                     |
| Page content and text                                       | `lib/content/*.ts` (one file per project/section)                                                 |
| Built-in content (projects, news, blog, team, partners)     | `lib/content/seed.ts`. Used when Supabase has no rows; a Supabase row overrides by slug           |
| Site settings, menu, project status tags, homepage settings | `lib/site.ts` (`homeContent.work.statuses` decides each project's tag and Ongoing/Completed page) |
| Heading styles                                              | `lib/typography.ts` (`pageTitleClass`, `sectionTitleClass`)                                       |
| Shared closing band ("Stay ahead with Greenalaya Nepal")    | `components/footer-stay-ahead.tsx`. Every main page and every project page ends with it           |
| Images                                                      | `public/images/<area>/` (`projects/`, `news/<post>/`, `blog/<post>/`, `team/`, `collaborators/`)  |
| Database SQL                                                | `supabase/*.sql`, run by hand in the Supabase SQL Editor (order in README.md)                     |
| Tests                                                       | `tests/e2e/` (Playwright; `npm run test:e2e` builds and starts the site itself)                   |

## Recipes

**New project page** (as Moonlight Dancer, Chinari, Butterfly, Junkiri):

1. Content: `lib/content/<name>-project.ts`, holding all text, image paths and the team.
2. Layout: `components/<name>-project-detail.tsx`. Copy the nearest existing one; end it with `<FooterStayAhead />`.
3. Register it in `app/projects/[slug]/page.tsx`: metadata (share card) and the render branch.
4. Add it to `seedProjects` in `lib/content/seed.ts`. The newest `created_at` becomes the lead project on the homepage.
5. Add its status in `lib/site.ts` → `homeContent.work.statuses`, and its card image alt text in `homeContent.work.images`.

**News post:** add to `seedNewsPosts` in `lib/content/seed.ts`. `content` is plain text, with paragraphs split by a blank line; write it as a template literal (backticks). A post announcing a project gets the shared photo-header layout by adding its slug to `projectAnnouncements` in `app/news/[slug]/page.tsx`. Other posts use their own layouts or the plain fallback.

**Blog post:** add to `seedBlogPosts` in `lib/content/seed.ts` (Markdown, inline source links, images in `public/images/blog/<post>/`).

**Publication (report or book, as Pollinator Week):**

1. PDF in `public/publications/`; cover in `public/images/` (about 1383×1108: the photo collage from the report's front page, not the whole page).
2. `lib/site.ts`: an export like `butterflyCountReport`, plus its line in `publicationCategoryBySlug`, `publicationMetadata`, `publicationCovers` and `publicationPageCounts`.
3. `seedResearch` in `lib/content/seed.ts`; `published_date` sets the order. Add its address to the sitemap and page checks in `tests/e2e/smoke.spec.ts`.
4. Before publishing, open every link inside the PDF as a visitor would (signed out).

**Place on the homepage map:** a butterfly count site goes in `lib/content/butterfly-count-sites.ts`; any other field event in `lib/content/field-event-sites.ts`, with its place in `lib/content/work-sites.ts`. Then update the number of dots in the "where we work map" test. Every place shows as its own small dot, never as a numbered cluster.

**Share buttons:** use `components/share-links.tsx`; do not write them out in a page.

**Hero that fills the screen:** `min-h-svh` with `pt-18` (the fixed header is 4.5rem). Content screens below it use `min-h-[calc(100svh-4.5rem)]`.

**Sections that fit the screen:** the user expects each section to fit one screen on their laptop. Scale spacing (and big type where needed) with the visible height using `clamp(min, Nsvh, max)` (e.g. `py-[clamp(3rem,9svh,7rem)]`) instead of fixed `py-20 sm:py-28`. Lay out long photo columns side by side rather than stacked. See `components/fireflies-pokhara-project-detail.tsx`.

**Section colours:** alternate white (`bg-background`) and light green (`bg-secondary`), and never put two of the same colour next to each other. The Home, About and Labs pages use the `home-*` colour tokens instead.

## Skill catalog

Pick from these. If none fits, say so and ask; do not install new skills or packages without the user's yes.

| Skill                                                                           | Use for                                                                                             |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `run`                                                                           | Start the site and see a change working                                                             |
| `web-design-guidelines`                                                         | Check a page or component against the Web Interface Guidelines (focus, images, copy, accessibility) |
| `design:accessibility-review`                                                   | WCAG 2.1 AA check (contrast, keyboard, screen readers)                                              |
| `design:design-critique`                                                        | A second opinion on layout, hierarchy and consistency                                               |
| `design:ux-copy`                                                                | Button labels, headings, empty states, error messages                                               |
| `vercel-react-best-practices`                                                   | React/Next.js performance (server components, images, bundle size)                                  |
| `vercel-composition-patterns`                                                   | Refactoring components that grow too many props                                                     |
| `tailwind-design-system`                                                        | Tailwind v4 tokens and shared component styles                                                      |
| `framer-motion`                                                                 | Animations                                                                                          |
| `d3-viz`, `dataviz`                                                             | Charts and data visuals on a page                                                                   |
| `claude-for-nonprofits:content-review`, `claude-for-nonprofits:org-voice-guide` | Checking public wording and keeping Greenalaya's voice                                              |
| `code-review`, `simplify`, `security-review`                                    | Review a change before committing                                                                   |
| `brag`, `brag-slim`                                                             | A launch video made from this website's code                                                        |

`.agents/skills/` (design-taste-frontend, impeccable) holds reference material only: those folders have no SKILL.md and do not load as skills.

## Verify before saying it works

1. `npx tsc --noEmit -p .`, then `npx eslint <changed files>`, then `npx prettier --check <changed files>`.
2. Load the page (`curl` the URL for a 200) and take screenshots with Playwright, in both light and dark themes. Look at the screenshots; do not assume. Test the real browser viewport, not the screen size: browser toolbars and the taskbar take about 140px.
   - **The user's own laptop:** 1920×1080 at 125% Windows scaling → page viewport about **1536×690** (test 1536×650 too). Always check this one.
   - Also: 1366×625 (1366×768 laptop), 1920×937, and phone 390×844.
3. Before a commit, run `npm run build` (with the dev server or `npm start` stopped and port 3000 free: a server left running during a build mixes old and new pages, and dozens of tests then fail). Then run the end-to-end tests against `npm start`, in three parts at once (about a minute): `PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 npx playwright test --fully-parallel --workers=1 --shard=1/3` (and `2/3`, `3/3`), each with its own `--output` folder.
4. Report failures plainly. The build's Supabase warning about `team_members.website_url` already existed before this file was written (see Open items).

## Rules (do not relitigate)

- **Use the Edit/Write tools for source files, not sed or python.** Shell edits are sometimes missed by the dev server and the Turbopack build cache. If a shell edit is unavoidable, check the served page afterwards. If a build looks stale, delete `.next/turbopack`, `.next/server`, `.next/static` and `.next/build`, then rebuild.
- **Never remove the hidden draft pages:** `/home-preview`, `/about-copy`, `/field-night`, `/nature-detective` and the components only they use (`components/home-preview`, `components/about-copy`, `components/field-night`, `components/quiz`).
- **Keep** `components/ui/liquid-glass-button.tsx`: it is unused on purpose; reuse it when the user asks for liquid glass.
- **Public pages show no** grant amounts or budgets, private emails or phone numbers, or grant referees. Name the funder and link to their page instead (decided for the MBZ grant, 2026-12-05).
- **Headings use sentence case**, the site's convention ("Why fireflies, and why Pokhara?"), even where a guideline says Title Case.
- **Team members' names and roles:** use exactly what the user gives; do not add degrees or titles.
- **Spell it "Siddartha Sapkota"** on every page, even when the user's message or a document says "Siddhartha" (decided 2026-12-12). His team slug and photo file keep `siddhartha-sapkota`.
- **No Team page and no member pages** (decided 2026-12-18): the team is shown only on About (`/about#team`). `/team` and `/team/<name>` redirect there. Team members' names are not links: no `author_url` on blog posts, no `href` on project team cards. Blog posts show the author's role under the name, e.g. "Researcher · Greenalaya Nepal".
- **Labs page** (decided 2026-12-30): `/labs` is open to Google, titled "Environmental AI Labs", and linked from the footer, not the top menu. Footer "Our Work" order: Projects, Publications, Environmental AI Labs. Do not bring back "We are not a commercial testing lab".
- **Commit only when asked**, on `master`, in the existing style (`feat: …`). Never commit `.env.local` or `.env.vercel`, and never print their values.
- **Ask before** anything hard to undo: pushing, changing Supabase data, deleting files the user made.

## Safety and privacy

- Photos of people (especially children and community members) only with consent; no personal details beyond what the user provides for publishing.
- Credit every photo that isn't Greenalaya's own (ask the user who took it).
- Keys live only in `.env.local` and Vercel. `SUPABASE_SERVICE_ROLE_KEY` is for scripts and must never reach the browser.

## Journal (update as things land)

- **2026-12-05:** Junkiri firefly project added (MBZ Species Conservation Fund grant, 2026): page `/projects/junkiri-fireflies-of-pokhara-valley` written from the grant application, news post `/news/mbz-grant-fireflies-pokhara-valley`, Labs pillar linked, "Stay ahead" band added to all project pages, project announcement news layout shared.
- **2026-12-12:** Blog post `/blog/butterfly-moth-tourism-nepal` (Siddartha Sapkota) added; founders' names unlinked, roles shown under blog author names; Junkiri page tidied (figures and team moved to the end and centred, goal numbers removed). Whole-site check found no unused code or files. Committed and pushed as `6736131`; commits now made as "Greenalaya Nepal" with the `greenalaya` GitHub account. Vercel deployment succeeded.
- **2026-12-14:** Junkiri page changes asked for by Binit: team is now Shreejana, Binit, Siddartha, all shown as "Researcher". The "Three goals" and "Conservation actions" sections are removed. Nepal's listed firefly species count is now 9, not 3, on the project page and the MBZ news post. The homepage "Our Flagship Species" Fireflies tile now links to the Junkiri page. Committed and pushed. The dev server hit a Turbopack error ("Next.js package not found") under Node v26.12.1, but the production build works.

- **2026-12-16:** Whole-site check: no broken pages, links or images. Homepage "Our impact so far" labels no longer run into the heading on short laptop screens. Page and section headings changed to sentence case (post, news, publication and project titles kept as written). Blog post `/blog/silent-disappearance-nepal-springs` (Sarita Pokhrel) added from her document, with the cover image the user gave (`public/images/blog/springs/spring-spout-village.jpg`). Second full code check: type check, lint, formatting, build and all 130 end-to-end tests pass; no unused source files, exports, packages, images or styles beyond the ones kept on purpose. `npm run dev` still fails under Node v26 (Turbopack "Next.js package not found"), so preview with `npm run build` then `npm start`. Sarita shown as "Researcher · Greenalaya Nepal". Committed and pushed.

- **2026-12-18:** Blog post `/blog/beyond-the-turquoise-lakes` (Nirjal Sapkota, "Researcher", published 19 Dec 2026) added, with captions under blog covers. Team page and member pages removed: `/team` and `/team/<name>` redirect to `/about#team`, and the header, footer, sitemap, blog author names and Junkiri team cards no longer link to them. Second whole-site check: crawled 124 pages, images and files (none broken), and all 19 DOI references resolve. Four styles left over from the Team page were removed from `app/globals.css` (`responsive-grid`, `aurora-*`), and `/about-copy`'s team link now points to `/about#team`. Speed work on Membership, About and blog: `/blog` now sends only card fields, not each post's full text (144 KB → 62 KB, and the copy every page preloads from the menu shrank from 83 KB to 15 KB); the membership QR image was re-saved pixel-identical without its unused transparency (122 KB → 96 KB). Tried and dropped: `content-visibility: auto` on off-screen sections gave no measurable gain in side-by-side tests and, on About, made links to `#advisors`, `#team` and `#partners` land up to 240 px off. Locally most of the remaining first-load time is Next.js's own scripts and layout. Type check, lint, formatting, build and 128 end-to-end tests pass. Committed and pushed.

- **2026-12-24:** Gokyo blog post now says "no recently published study" (summary and text). Publication PDF preview fixed: Chrome showed "This page has been blocked by Chrome" because the preview `<iframe>` had a `sandbox` attribute (Chrome won't run its PDF viewer in a sandboxed frame); removed. Phones can't show a PDF in an `<iframe>` at all, so on phones and tablets the preview now draws pages with PDF.js (`pdfjs-dist`, legacy build, loaded only when a phone opens a preview): `components/pdf-page-viewer.tsx`. Computers keep the browser's own viewer. Type check, lint, formatting, build and 128 end-to-end tests pass. Committed and pushed.

- **2026-12-30:** Publication `/publications/global-big-butterfly-count-nepal-2026-report` added the same way as the Pollinator Week report (entry in `lib/site.ts` and `seedResearch`, cover made from the report's front-page collage). PDF is the 30 Dec 2026 version, report no. GN-BU-026-02; the 21 Dec copy (026-05) is an older draft. Whole-site check: Next.js 16.2.7 → 16.4.6 and sharp 0.34 → 0.35 (fixes critical published security holes; `npm audit` now reports 0). The new Next.js blocks the share-card renderer (`/og`) from fetching local addresses, so `app/og/route.tsx` now loads the pictures itself; a test covers it. Share buttons on publications, news and blog posts now come from one component, `components/share-links.tsx`: on phones each is as wide as its name, side by side; on laptops they are three centred rows in the side card, which publications now have too, like news and blog (asked for by the user). Homepage map: numbered clusters removed (the user wants every place shown as its own small dot; `leaflet.markercluster` uninstalled), and the 25 sites of the September 2026 count added from `lib/content/butterfly-count-sites.ts`, placed by the iNaturalist project's records and OpenStreetMap. Their popups link to the report, so publish the map and the report together. Unused leftovers removed: `about-rings.png`, two unread settings in `lib/site.ts`, and button styles nothing used. `npm run dev` works again under Node v26. The blog list page, menus, footer, search box and the label and back link on each post now say "Blogs" (user's choice); the address stays `/blog`. Google: Search Console is set up (Domain property, two verified owners); on 2026-12-30 the sitemap was submitted and indexing requested for `/blog` and the four posts Google did not know. The site's address in `lib/site.ts` is now `https://www.greenalayanepal.org.np`, because the address without "www" redirects there and Google was being told the opposite. Cut-off links `/blog/beyond-the` and `/blog/fireflies-` now open the full posts. Type check, lint, formatting, build and 136 end-to-end tests pass. Committed and pushed, report and map included (user's decision), as `74cbd7f`.

- **2026-12-30 (later the same day):** Labs page opened to Google (no longer `noindex`, added to the sitemap, now 31 pages), titled "Environmental AI Labs", with its own search description in `app/labs/page.tsx`; its introduction no longer says "We are not a commercial testing lab". "AI Labs" was tried in the top menu and removed again at the user's request; the footer link now says "Environmental AI Labs" and comes last under "Our Work". Google's live tests (run by the user's browser assistant) passed for the homepage, Labs page and butterfly report. Its two other findings needed no change: no page shows `&#39;` in its title, description or text (all 31 checked), and `/research` already redirects to `/publications`. Type check, lint, formatting, build and 136 end-to-end tests pass. Committed and pushed; last commit `8241b31`, checked on the live site.

## Open items

- **Google Search Console to-do** (the user or their browser assistant works in Search Console; code changes happen here; the user has the final prompt):
  1. Confirm with the user that indexing was requested for `/labs` and `/publications/global-big-butterfly-count-nepal-2026-report`, and that the sitemap `https://www.greenalayanepal.org.np/sitemap.xml` shows 31 pages. Do not request again the pages asked for on 2026-12-30 (`/blog` and the springs, butterfly-moth tourism, data-before-algorithms and ai-environment posts).
  2. About 2027-01-06: check Pages (14 indexed on 2026-12-25) and whether those five pages, `/labs` and the report are on Google.
  3. After Google visits again: "User-declared" and "Google-selected" addresses should both be www (URL Inspection on the homepage).
  4. Monthly: Performance (125 clicks, 718 impressions for 29 Sep to 28 Dec 2026), Manual actions, Security issues.
  5. Find where the cut-off links `/blog/beyond-the` and `/blog/fireflies-` were shared; they now redirect.
  6. Keep both verification records and both owners. "Page with redirect" and icon files under "not indexed" are normal.
- Suggested, not yet agreed: links between related blog posts (e.g. the springs and Gokyo lakes posts), and a little more space on phones between the "All blogs" button and the "Blogs" label on blog posts.
- Butterfly count report: the "interactive map" link (PDF page 10) opens a Microsoft sign-in page for the public. When the user sends a corrected PDF, replace `public/publications/global_big_butterfly_count_nepal_2026_report.pdf`. The PDF's Figure 1 also puts Pushpalal Park and Bhattedanda in the wrong place, compared with the iNaturalist records. Consent for the Kanchanpur school students' photo (page 16) was given (confirmed by the user, 2026-12-30).

- Springs blog post: ask who made the cover image, to credit it if it isn't Greenalaya's own. (Sarita Pokhrel's role is "Researcher", as the user gave on 2026-12-16.)

- Junkiri hero photo: credit the photographer (ask the user who took it).
- The MBZ grant news post says the project "is led by Shreejana…", which conflicts with the roles the user gave. Ask before changing.
- Butterfly and moth tourism blog post (`/blog/butterfly-moth-tourism-nepal`, added 2026-12-12): ask who took Figures 2–5 (credit them), whether the six people in Figure 4 agreed to appear, and whether the publish date (12 Dec 2026) is right.
- The news post date (4 Dec 2026) is a placeholder; confirm the real announcement date.
- Supabase is missing the `team_members.website_url` column. `supabase/phase12-content-schema.sql` fixes the team and blog schema warnings; it is listed in the README order and has to be run by the user in the SQL Editor.
- **On hold (user, 2026-12-30): Neha Joshi's FrogLog article.** "The frog we see, and the frog we miss: reflections from Nepal", FrogLog 129 (December 2026, vol. 32 no. 2), printed pages 47–49 (PDF pages 48–50): https://www.iucn-amphibians.org/wp-content/uploads/sites/4/2026/12/FrogLog-129-December-2026.pdf. Suggested plan, not yet agreed: a blog post with a short summary, one or two brief quotes and a "Read in FrogLog" button (the `source_url` button now always says "Read on Medium"), author "Neha Joshi", role "Member" as the user described. The issue states no reuse licence, so the full text needs the editors' permission; leave out the author's personal email. Still to ask: Neha's agreement, the role to show, and a cover photo with its credit. Start only when the user says so.
- Homepage "From the Blog" section is planned once there are more posts: its own screen after Publications, before News.
