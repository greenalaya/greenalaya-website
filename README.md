# Greenalaya Nepal

Public website for [Greenalaya Nepal](https://greenalayanepal.org.np) — research, conservation, and green enterprise in Nepal.

**Stack:** Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript, Supabase (Postgres, Storage), optional Resend for contact alerts.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable                        | Required     | Purpose                                           |
| ------------------------------- | ------------ | ------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Yes          | Supabase project URL                              |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes          | Public anon key for data + auth                   |
| `SUPABASE_SERVICE_ROLE_KEY`     | Scripts only | `apply-phase4.mjs`, `update-butterfly-db-url.mjs` |
| `RESEND_API_KEY`                | Optional\*   | Email staff on contact form submit                |
| `CONTACT_NOTIFY_EMAIL`          | Optional\*   | Recipient for contact alerts                      |
| `CONTACT_FROM_EMAIL`            | Optional\*   | Sender for Resend                                 |

\* Required for the `/membership` form: it has no database, so a submission's only destination is an email (with the identification document and payment receipt attached) sent to `CONTACT_NOTIFY_EMAIL` via Resend. Without these three set, the membership form shows "temporarily unavailable".

Never commit `.env.local` or expose the service role key in the browser.

## Supabase setup

Run SQL files in order in **Supabase → SQL Editor**:

1. [`supabase/schema.sql`](supabase/schema.sql) — base tables (`research`, `team_members`, `news`)
2. [`supabase/phase3.sql`](supabase/phase3.sql) — projects, contact form, storage
3. [`supabase/phase2-migrate.sql`](supabase/phase2-migrate.sql) — legacy content from GitHub Pages (needs the `projects` table from phase3)
4. [`supabase/phase4.sql`](supabase/phase4.sql) — content seeds, PDF URL sync
5. [`supabase/phase6.sql`](supabase/phase6.sql) — `collaborators` and `supported_by` tables for the About page marquee
6. [`supabase/phase7-hardening.sql`](supabase/phase7-hardening.sql) — DB-level rate limiting on contact form inserts
7. [`supabase/phase9-team-linkedin.sql`](supabase/phase9-team-linkedin.sql) — `linkedin_url` column on `team_members`
8. [`supabase/phase10-team-website.sql`](supabase/phase10-team-website.sql) — `website_url` column on `team_members`
9. [`supabase/phase10-blog.sql`](supabase/phase10-blog.sql) — `blog_posts` table
10. [`supabase/phase11-hardening.sql`](supabase/phase11-hardening.sql) — missing columns, removes legacy project rows, fixes the contact rate limit (run last; re-run after phase2-migrate)
11. [`supabase/phase12-content-schema.sql`](supabase/phase12-content-schema.sql) — adds the `team_members.website_url` column and `blog_posts` table if they are missing (safe to re-run)
12. [`supabase/phase13-dashboard.sql`](supabase/phase13-dashboard.sql) — team dashboard (`/dashboard`): team list, access requests, project access, tasks, updates and their access rules. Fill in the first admin's name and email in the SQL Editor only, never in this public repository (safe to re-run)

**Team dashboard sign-in:** people sign in with email and password. New people press “Request access”; an admin approves them on the dashboard's Team page; only then does the site email them a link to choose a password. Settings in Supabase → Authentication:

- **URL Configuration → Redirect URLs:** add `https://www.greenalayanepal.org.np/dashboard` and, for local testing, `http://localhost:3000/dashboard`.
- **Email → SMTP Settings:** Supabase's own sender only reaches members of the Supabase organization, about 2 emails an hour. To reach the whole team, verify the domain in Resend, then enter host `smtp.resend.com`, port `465`, username `resend`, and a Resend API key as the password.

The dashboard is only for project tasks and updates. There is no staff/admin login for the website's content — it is edited directly in Supabase Table Editor (see below). If you previously applied an older version of phase3/phase7 that added staff RLS policies and an `is_staff()` function, run [`supabase/phase8-remove-staff-access.sql`](supabase/phase8-remove-staff-access.sql) once to drop them.

One-off: [`supabase/phase3-butterfly-url.sql`](supabase/phase3-butterfly-url.sql) (or `node scripts/update-butterfly-db-url.mjs`) points the butterfly publication's `pdf_url` at the deployed asset — run after uploading the PDF.

### Contact email alerts

After deploying with Resend configured:

```bash
node scripts/setup-contact-alerts.mjs
```

## Content management (Supabase Studio)

This project uses **Supabase Table Editor** as the CMS — there is no in-app content editor or admin panel. Edit tables directly in the Supabase dashboard.

| Table                 | Public page     | Notes                                                          |
| --------------------- | --------------- | -------------------------------------------------------------- |
| `research`            | `/publications` | Publications; set `pdf_url` for downloads                      |
| `team_members`        | `/about#team`   | `slug` must be URL-safe                                        |
| `news`                | `/news`         | `published_at` controls sort order                             |
| `projects`            | `/projects`     | Overrides seed projects by `slug`; new slugs are not published |
| `contact_submissions` | —               | View in Supabase Table Editor                                  |

**Upload assets:** Supabase → Storage → `public-assets` bucket. Use the file's public URL (`https://<project>.supabase.co/storage/v1/object/public/public-assets/...`) in content rows.

**PDFs:** Host under `public/publications/` or Storage; update `pdf_url` in `research`.

When tables are empty locally, the site shows **seed fallbacks** from [`lib/content/seed.ts`](lib/content/seed.ts) for team, news, research, and projects.

## Scripts

| Command                   | Description                                                    |
| ------------------------- | -------------------------------------------------------------- |
| `npm run dev`             | Development server                                             |
| `npm run build`           | Production build                                               |
| `npm run start`           | Start production server                                        |
| `npm run lint`            | ESLint                                                         |
| `npm run test:e2e`        | Playwright smoke tests                                         |
| `npm run db:apply-phase4` | Seed team, news, projects (needs service role in `.env.local`) |

## Deployment

Deploy to Vercel (or similar) with the same env vars. Set production URL in [`lib/site.ts`](lib/site.ts) (`siteConfig.url`).

Verify after deploy:

- `/sitemap.xml` and `/robots.txt` load
- Contact form saves to `contact_submissions`
- Butterfly PDF opens from `/publications`

## Project structure

```
app/           Pages (App Router)
components/    UI components
lib/           Site config, Supabase clients, server actions, seeds
public/        Static assets (logo, images, publications PDF)
supabase/      SQL migrations
scripts/       Phase apply, contact alerts, favicon generation
tests/e2e/     Playwright smoke tests
```
