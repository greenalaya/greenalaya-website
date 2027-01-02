-- Phase 13: Team dashboard (/dashboard): sign-in list, project access, tasks and updates.
-- Run in Supabase → SQL Editor. Safe to re-run: it never deletes dashboard data.
--
-- BEFORE RUNNING: fill in the first admin's name and email near the end of this file, in the
-- SQL Editor only. This repository is public, so never save a real email address here.
--
-- How access works:
--   1. Someone asks for access (dashboard_requests). That alone gives them nothing.
--   2. An admin approves, which puts their email in dashboard_logins.
--   3. Only then can they get an account: a link sent to that email proves it is theirs, and
--      they choose a password. From then on they sign in with email and password.
-- Every table below checks the list on every request, so removing someone stops their access at
-- once.

begin;

-- ---------------------------------------------------------------- Tables

create table if not exists public.dashboard_people (
  id bigint generated always as identity primary key,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  role text not null default 'Member',
  created_at timestamptz not null default now()
);
create unique index if not exists dashboard_people_name_key
  on public.dashboard_people (lower(btrim(name)));
-- An admin can do everything. A lead is a member who can also add tasks in their own projects.
alter table public.dashboard_people drop constraint if exists dashboard_people_role_check;
alter table public.dashboard_people add constraint dashboard_people_role_check
  check (role in ('Admin', 'Lead', 'Member'));

-- Profile photos, as small JPEGs (the page shrinks them first). Kept here and not in Storage, so
-- the same rules protect them and a photo goes when its person does.
create table if not exists public.dashboard_photos (
  person_id bigint primary key references public.dashboard_people (id) on delete cascade,
  photo text not null check (
    char_length(photo) <= 120000 and photo ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+=*$'
  )
);

-- Emails are kept apart from names, so that only admins can read them.
create table if not exists public.dashboard_logins (
  person_id bigint primary key references public.dashboard_people (id) on delete cascade,
  email text not null unique
    check (email = lower(btrim(email)) and email ~ '^[^@[:space:]]+@[^@[:space:]]+$')
);

-- When they chose their password, after opening the link in their email.
alter table public.dashboard_logins add column if not exists password_set_at timestamptz;

-- People waiting for an admin's answer. Approving or declining removes the row.
create table if not exists public.dashboard_requests (
  id bigint generated always as identity primary key,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  email text not null unique
    check (char_length(email) <= 254 and email = lower(btrim(email))
      and email ~ '^[^@[:space:]]+@[^@[:space:]]+$'),
  requested_on date not null default (now() at time zone 'Asia/Kathmandu')::date
);

create table if not exists public.dashboard_access (
  person_id bigint not null references public.dashboard_people (id) on delete cascade,
  project text not null check (char_length(project) between 1 and 200),
  primary key (person_id, project)
);

-- Projects an admin adds in the dashboard. They stay inside it: the website's own projects are in
-- its code. Tasks, updates and access refer to both kinds by slug.
create table if not exists public.dashboard_projects (
  id bigint generated always as identity primary key,
  slug text not null unique generated always as ('added/' || id::text) stored,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  summary text not null default '' check (char_length(summary) <= 200),
  created_at timestamptz not null default now()
);
create unique index if not exists dashboard_projects_name_key
  on public.dashboard_projects (lower(btrim(name)));

-- The website's own projects that an admin took off the dashboard. Only the dashboard hides them;
-- their tasks and updates are kept, so they can be put back.
create table if not exists public.dashboard_hidden (
  project text primary key check (char_length(project) between 1 and 200)
);

create table if not exists public.dashboard_tasks (
  id bigint generated always as identity primary key,
  project text not null check (char_length(project) between 1 and 200),
  title text not null check (char_length(btrim(title)) between 1 and 120),
  person_id bigint references public.dashboard_people (id) on delete set null,
  due date not null,
  status text not null default 'To do' check (status in ('To do', 'In progress', 'Done')),
  created_at timestamptz not null default now()
);
create index if not exists dashboard_tasks_project_idx on public.dashboard_tasks (project);
create index if not exists dashboard_tasks_person_idx on public.dashboard_tasks (person_id);

-- ---------------------------------------------------------------- Who is asking?

-- The signed-in person, or null for anyone who is not on the team. A password only counts once
-- the person has proved the email is theirs and chosen it themselves, and only for sign-ins after
-- that: otherwise a stranger could register a teammate's email first, with a password of their own.
create or replace function public.dashboard_person_id()
returns bigint
language sql stable security definer set search_path = ''
as $$
  select l.person_id
  from public.dashboard_logins l
  where l.email = lower(auth.jwt() ->> 'email')
    and auth.uid() is not null
    and auth.jwt() ? 'amr'
    and not exists (
      select 1 from jsonb_path_query(auth.jwt() -> 'amr', '$[*]') as used
      where coalesce(used ->> 'method', used #>> '{}') = 'password'
        and (
          l.password_set_at is null
          or coalesce((used ->> 'timestamp')::numeric, 0)
            < floor(extract(epoch from l.password_set_at))
        )
    )
$$;

create or replace function public.dashboard_needs_password()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.dashboard_logins l
    where l.person_id = public.dashboard_person_id() and l.password_set_at is null
  )
$$;

-- Called right after someone chooses a password. Only counts when they came in by the email link.
create or replace function public.dashboard_password_saved()
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if public.dashboard_person_id() is null
    or jsonb_path_exists(auth.jwt() -> 'amr', '$[*] ? (@.method == "password")')
  then
    raise exception 'Open the link in your email first';
  end if;
  update public.dashboard_logins set password_set_at = now()
  where person_id = public.dashboard_person_id();
end;
$$;

-- "Request access", open to anyone. It answers the same whether the email is new, already waiting
-- or already on the team, and stops taking requests while 50 are waiting, so it can't be flooded.
create or replace function public.dashboard_request_access(person_name text, person_email text)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if exists (
      select 1 from public.dashboard_logins l where l.email = lower(btrim(person_email))
    )
    or (select count(*) from public.dashboard_requests) >= 50
  then
    return;
  end if;
  insert into public.dashboard_requests (name, email)
  values (btrim(person_name), lower(btrim(person_email)))
  on conflict (email) do nothing;
end;
$$;

create or replace function public.dashboard_person_name()
returns text
language sql stable security definer set search_path = ''
as $$
  select p.name from public.dashboard_people p where p.id = public.dashboard_person_id()
$$;

create or replace function public.dashboard_is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.dashboard_people p
    where p.id = public.dashboard_person_id() and p.role = 'Admin'
  )
$$;

create or replace function public.dashboard_is_lead()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.dashboard_people p
    where p.id = public.dashboard_person_id() and p.role = 'Lead'
  )
$$;

-- Who added a task, filled in by the database, so that leads can take back only their own.
alter table public.dashboard_tasks add column if not exists added_by bigint
  default public.dashboard_person_id()
  references public.dashboard_people (id) on delete set null;
create index if not exists dashboard_tasks_added_by_idx on public.dashboard_tasks (added_by);

create or replace function public.dashboard_can_open(project_slug text)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select public.dashboard_is_admin() or exists (
    select 1 from public.dashboard_access a
    where a.person_id = public.dashboard_person_id() and a.project = project_slug
  )
$$;

-- Saves the caller's own photo, or removes it when given null.
create or replace function public.dashboard_set_photo(new_photo text)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  me bigint := public.dashboard_person_id();
begin
  if me is null then
    raise exception 'Not on the dashboard team';
  end if;
  if new_photo is null then
    delete from public.dashboard_photos where person_id = me;
  else
    insert into public.dashboard_photos (person_id, photo) values (me, new_photo)
    on conflict (person_id) do update set photo = excluded.photo;
  end if;
end;
$$;

-- The author is filled in here, never by the browser, so nobody can post as someone else. The
-- name is kept with the update, so it still reads well after that person leaves the team.
create table if not exists public.dashboard_updates (
  id bigint generated always as identity primary key,
  project text not null check (char_length(project) between 1 and 200),
  text text not null check (char_length(btrim(text)) between 1 and 1000),
  author_id bigint default public.dashboard_person_id()
    references public.dashboard_people (id) on delete set null,
  author_name text not null default public.dashboard_person_name(),
  posted_on date not null default (now() at time zone 'Asia/Kathmandu')::date,
  created_at timestamptz not null default now()
);
create index if not exists dashboard_updates_project_idx on public.dashboard_updates (project);
create index if not exists dashboard_updates_author_idx on public.dashboard_updates (author_id);

-- Adds a person and their email together, or neither, and clears their request if they made one.
-- Runs with the caller's own rights, so the rules below still decide who may do it (admins).
create or replace function public.dashboard_add_person(
  person_name text, person_email text, person_role text
)
returns bigint
language plpgsql security invoker set search_path = ''
as $$
declare
  new_id bigint;
begin
  insert into public.dashboard_people (name, role)
  values (btrim(person_name), person_role)
  returning id into new_id;
  insert into public.dashboard_logins (person_id, email)
  values (new_id, lower(btrim(person_email)));
  delete from public.dashboard_requests where email = lower(btrim(person_email));
  return new_id;
end;
$$;

-- Removes an added project with its tasks, updates and access, or nothing at all. Runs with the
-- caller's own rights too, so only admins can.
create or replace function public.dashboard_remove_project(project_slug text)
returns void
language plpgsql security invoker set search_path = ''
as $$
begin
  delete from public.dashboard_projects where slug = project_slug;
  if not found then
    raise exception 'Only an admin can remove a project, and only one added in the dashboard';
  end if;
  delete from public.dashboard_tasks where project = project_slug;
  delete from public.dashboard_updates where project = project_slug;
  delete from public.dashboard_access where project = project_slug;
end;
$$;

-- ---------------------------------------------------------------- Permissions

-- Start from nothing, then give signed-in people only the actions the dashboard has.
revoke all on
  public.dashboard_people, public.dashboard_logins, public.dashboard_requests,
  public.dashboard_access, public.dashboard_tasks, public.dashboard_updates,
  public.dashboard_photos, public.dashboard_projects, public.dashboard_hidden
from public, anon, authenticated;

grant select, delete on public.dashboard_people to authenticated;
grant insert (name, role) on public.dashboard_people to authenticated;
grant update (role) on public.dashboard_people to authenticated;
grant select on public.dashboard_photos to authenticated;
grant select, delete on public.dashboard_projects to authenticated;
grant insert (name, summary) on public.dashboard_projects to authenticated;
grant select, insert, delete on public.dashboard_hidden to authenticated;
grant select on public.dashboard_logins to authenticated;
grant insert (person_id, email) on public.dashboard_logins to authenticated;
grant select, delete on public.dashboard_requests to authenticated;
grant select, delete on public.dashboard_access to authenticated;
grant insert (person_id, project) on public.dashboard_access to authenticated;
grant select, delete on public.dashboard_tasks to authenticated;
grant insert (project, title, person_id, due) on public.dashboard_tasks to authenticated;
grant update (status) on public.dashboard_tasks to authenticated;
grant select, delete on public.dashboard_updates to authenticated;
grant insert (project, text) on public.dashboard_updates to authenticated;

revoke all on function
  public.dashboard_person_id(), public.dashboard_person_name(), public.dashboard_is_admin(),
  public.dashboard_is_lead(),
  public.dashboard_can_open(text), public.dashboard_add_person(text, text, text),
  public.dashboard_needs_password(), public.dashboard_password_saved(),
  public.dashboard_set_photo(text), public.dashboard_remove_project(text)
from public, anon;
grant execute on function
  public.dashboard_person_id(), public.dashboard_person_name(), public.dashboard_is_admin(),
  public.dashboard_is_lead(),
  public.dashboard_can_open(text), public.dashboard_add_person(text, text, text),
  public.dashboard_needs_password(), public.dashboard_password_saved(),
  public.dashboard_set_photo(text), public.dashboard_remove_project(text)
to authenticated;

revoke all on function public.dashboard_request_access(text, text) from public;
grant execute on function public.dashboard_request_access(text, text) to anon, authenticated;

-- ---------------------------------------------------------------- Rules for each table

alter table public.dashboard_people enable row level security;
alter table public.dashboard_projects enable row level security;
alter table public.dashboard_hidden enable row level security;
alter table public.dashboard_photos enable row level security;
alter table public.dashboard_logins enable row level security;
alter table public.dashboard_requests enable row level security;
alter table public.dashboard_access enable row level security;
alter table public.dashboard_tasks enable row level security;
alter table public.dashboard_updates enable row level security;

drop policy if exists "Team reads people" on public.dashboard_people;
create policy "Team reads people" on public.dashboard_people
  for select to authenticated using ((select public.dashboard_person_id()) is not null);
drop policy if exists "Admins add people" on public.dashboard_people;
create policy "Admins add people" on public.dashboard_people
  for insert to authenticated with check ((select public.dashboard_is_admin()));
-- Not yourself, here and below, so there is always at least one admin.
drop policy if exists "Admins change other people's role" on public.dashboard_people;
create policy "Admins change other people's role" on public.dashboard_people
  for update to authenticated
  using ((select public.dashboard_is_admin()) and id <> (select public.dashboard_person_id()));
drop policy if exists "Admins remove other people" on public.dashboard_people;
create policy "Admins remove other people" on public.dashboard_people
  for delete to authenticated
  using ((select public.dashboard_is_admin()) and id <> (select public.dashboard_person_id()));

drop policy if exists "Team sees photos" on public.dashboard_photos;
create policy "Team sees photos" on public.dashboard_photos
  for select to authenticated using ((select public.dashboard_person_id()) is not null);

drop policy if exists "Read own projects" on public.dashboard_projects;
create policy "Read own projects" on public.dashboard_projects
  for select to authenticated using (public.dashboard_can_open(slug));
drop policy if exists "Admins add projects" on public.dashboard_projects;
create policy "Admins add projects" on public.dashboard_projects
  for insert to authenticated with check ((select public.dashboard_is_admin()));
drop policy if exists "Admins remove projects" on public.dashboard_projects;
create policy "Admins remove projects" on public.dashboard_projects
  for delete to authenticated using ((select public.dashboard_is_admin()));

drop policy if exists "Team sees what is hidden" on public.dashboard_hidden;
create policy "Team sees what is hidden" on public.dashboard_hidden
  for select to authenticated using ((select public.dashboard_person_id()) is not null);
drop policy if exists "Admins hide projects" on public.dashboard_hidden;
create policy "Admins hide projects" on public.dashboard_hidden
  for insert to authenticated with check ((select public.dashboard_is_admin()));
drop policy if exists "Admins put projects back" on public.dashboard_hidden;
create policy "Admins put projects back" on public.dashboard_hidden
  for delete to authenticated using ((select public.dashboard_is_admin()));

drop policy if exists "Admins read emails" on public.dashboard_logins;
create policy "Admins read emails" on public.dashboard_logins
  for select to authenticated using ((select public.dashboard_is_admin()));
drop policy if exists "Admins add emails" on public.dashboard_logins;
create policy "Admins add emails" on public.dashboard_logins
  for insert to authenticated with check ((select public.dashboard_is_admin()));

drop policy if exists "Admins read requests" on public.dashboard_requests;
create policy "Admins read requests" on public.dashboard_requests
  for select to authenticated using ((select public.dashboard_is_admin()));
drop policy if exists "Admins answer requests" on public.dashboard_requests;
create policy "Admins answer requests" on public.dashboard_requests
  for delete to authenticated using ((select public.dashboard_is_admin()));

-- Leads see who else is on their projects, to choose whom a task is for.
drop policy if exists "Read own access, leads their projects, admins all" on public.dashboard_access;
create policy "Read own access, leads their projects, admins all" on public.dashboard_access
  for select to authenticated
  using (
    (select public.dashboard_is_admin())
    or person_id = (select public.dashboard_person_id())
    or ((select public.dashboard_is_lead()) and public.dashboard_can_open(project))
  );
drop policy if exists "Admins give access" on public.dashboard_access;
create policy "Admins give access" on public.dashboard_access
  for insert to authenticated with check ((select public.dashboard_is_admin()));
drop policy if exists "Admins take access away" on public.dashboard_access;
create policy "Admins take access away" on public.dashboard_access
  for delete to authenticated using ((select public.dashboard_is_admin()));

drop policy if exists "Read tasks of own projects" on public.dashboard_tasks;
create policy "Read tasks of own projects" on public.dashboard_tasks
  for select to authenticated using (public.dashboard_can_open(project));
drop policy if exists "Move tasks of own projects" on public.dashboard_tasks;
create policy "Move tasks of own projects" on public.dashboard_tasks
  for update to authenticated
  using (public.dashboard_can_open(project)) with check (public.dashboard_can_open(project));
drop policy if exists "Admins and leads add tasks" on public.dashboard_tasks;
create policy "Admins and leads add tasks" on public.dashboard_tasks
  for insert to authenticated
  with check (
    (select public.dashboard_is_admin())
    or ((select public.dashboard_is_lead()) and public.dashboard_can_open(project))
  );
drop policy if exists "Admins delete tasks, leads those they added" on public.dashboard_tasks;
create policy "Admins delete tasks, leads those they added" on public.dashboard_tasks
  for delete to authenticated
  using (
    (select public.dashboard_is_admin())
    or (
      (select public.dashboard_is_lead())
      and added_by = (select public.dashboard_person_id())
      and public.dashboard_can_open(project)
    )
  );

drop policy if exists "Read updates of own projects" on public.dashboard_updates;
create policy "Read updates of own projects" on public.dashboard_updates
  for select to authenticated using (public.dashboard_can_open(project));
drop policy if exists "Post updates to own projects" on public.dashboard_updates;
create policy "Post updates to own projects" on public.dashboard_updates
  for insert to authenticated
  with check (
    public.dashboard_can_open(project) and author_id = (select public.dashboard_person_id())
  );
drop policy if exists "Delete own updates, admins any" on public.dashboard_updates;
create policy "Delete own updates, admins any" on public.dashboard_updates
  for delete to authenticated
  using (
    (select public.dashboard_is_admin())
    or (author_id = (select public.dashboard_person_id()) and public.dashboard_can_open(project))
  );

-- ---------------------------------------------------------------- Accounts

-- Only people on the list can get an account, so strangers can't make the site send emails.
-- An account's email can't be switched to someone else's either. (The website has no other
-- accounts: visitors never sign in.)
create or replace function public.dashboard_check_account()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if tg_op = 'UPDATE' and new.email is not distinct from old.email then
    return new;
  end if;
  if tg_op = 'UPDATE'
    or not exists (
      select 1 from public.dashboard_logins l where l.email = lower(new.email)
    )
  then
    raise exception 'This email is not on the dashboard team';
  end if;
  return new;
end;
$$;
revoke all on function public.dashboard_check_account() from public, anon, authenticated;

drop trigger if exists dashboard_check_account on auth.users;
create trigger dashboard_check_account
  before insert or update of email on auth.users
  for each row execute function public.dashboard_check_account();

-- ---------------------------------------------------------------- First admin

do $$
declare
  admin_name text := 'FIRST ADMIN NAME';   -- <- change in the SQL Editor
  admin_email text := 'FIRST ADMIN EMAIL'; -- <- change in the SQL Editor
  new_id bigint;
begin
  if exists (select 1 from public.dashboard_people where role = 'Admin') then
    return; -- already set up
  end if;
  if admin_name = 'FIRST ADMIN NAME' or admin_email not like '%@%' then
    raise exception 'Fill in the first admin''s name and email near the end, then run again';
  end if;
  insert into public.dashboard_people (name, role)
  values (btrim(admin_name), 'Admin') returning id into new_id;
  insert into public.dashboard_logins (person_id, email)
  values (new_id, lower(btrim(admin_email)));
end $$;

commit;

-- Make the new tables visible to the website straight away.
notify pgrst, 'reload schema';
