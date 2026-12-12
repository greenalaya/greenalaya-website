import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  MapPin,
  Search,
  Sparkles,
  Sprout,
  Users,
} from "lucide-react";
import { FooterStayAhead } from "@/components/footer-stay-ahead";
import { ProjectStatusTag } from "@/components/project-status-tag";
import { firefliesPokharaProject as project } from "@/lib/content/fireflies-pokhara-project";
import { pageTitleClass, sectionTitleClass } from "@/lib/typography";

const activityIcons = [Search, Lightbulb, GraduationCap, Users, Sprout] as const;

export function FirefliesPokharaProjectDetail() {
  return (
    <main className="overflow-hidden bg-background">
      {/* One screen tall at any resolution (below the 4.5rem site header); taller only when
          the text needs more room, as on small phones. */}
      <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[#06130b] pt-18">
        {/* Phones: the photo fills the hero. Wide screens: it sits on the right, fading into
            the dark behind the text, so the glowing lantern stays clear of the words. */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[64%]">
          <Image
            src={project.heroImage}
            alt="A firefly glowing yellow-green on a mossy rock at night"
            fill
            preload
            sizes="(min-width: 1024px) 64vw, 100vw"
            className="object-cover object-[62%_50%] lg:object-[45%_50%]"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,12,6,0.92)_0%,rgba(4,12,6,0.7)_45%,rgba(4,12,6,0.1)_100%)] lg:bg-[linear-gradient(90deg,#040c06_0%,#040c06_36%,rgba(4,12,6,0.55)_50%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(4,12,6,0.7)_0%,transparent_45%)]" />
        {/* Spacing and type below scale with the visible height (svh) on laptops, so the whole
            text block fits short browser windows (e.g. 1536x864 at 125% scaling). */}
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 py-[clamp(0.75rem,2.5svh,2rem)] sm:px-8 lg:px-12">
          <Link
            href="/projects"
            className="-my-2.5 inline-flex min-h-11 w-fit items-center gap-2 py-2.5 text-sm font-semibold text-white/85 transition hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> All projects
          </Link>
          <div className="my-auto max-w-5xl py-[clamp(0.5rem,2.5svh,2rem)] lg:max-w-[52%]">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#d6f26b]">
              Citizen science &amp; habitat conservation
            </p>
            <ProjectStatusTag
              slug={project.slug}
              className="mt-[clamp(0.75rem,2svh,1.25rem)] block"
            />
            <h1
              className={`${pageTitleClass} mt-3 text-white lg:text-[clamp(2.5rem,7.5svh,3.5rem)]`}
            >
              <span translate="no">{project.shortTitle}</span>
              <span className="mt-2 block text-2xl font-normal leading-tight text-white/90 sm:text-3xl lg:text-[clamp(1.625rem,4.5svh,2.25rem)]">
                {project.subtitle}
              </span>
            </h1>
            <p className="mt-[clamp(1rem,3svh,1.75rem)] max-w-2xl text-base leading-relaxed text-white/85 sm:text-xl lg:text-[clamp(1.0625rem,2.6svh,1.25rem)]">
              {project.summary}
            </p>
            <div className="mt-[clamp(1rem,3svh,2rem)] flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/85">
              <span className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4 text-[#d6f26b]" />
                {project.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarDays aria-hidden="true" className="size-4 text-[#d6f26b]" />
                {project.period}
              </span>
              <span className="inline-flex items-center gap-2">
                <Sparkles aria-hidden="true" className="size-4 text-[#d6f26b]" />
                Fireflies (Lampyridae: Luciolinae)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* The funder, right after the hero. The logo and spacing scale with the visible height
          (svh). Key figures and the team are at the end of the page. */}
      <section
        aria-label="Project funder"
        className="bg-secondary px-5 py-[clamp(2rem,6svh,4rem)] sm:px-8 lg:px-12"
      >
        <div className="mx-auto w-full max-w-7xl">
          <div
            role="group"
            aria-labelledby="grant-heading"
            className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10"
          >
            <a
              href={project.grant.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.grant.funder} grant explorer (opens in a new tab)`}
              className="relative block h-[clamp(3.5rem,9svh,5rem)] w-[clamp(6.5rem,16svh,9rem)] shrink-0 overflow-hidden rounded-xl border border-border bg-white transition-colors hover:border-primary"
            >
              <Image
                src={project.grant.funderLogo}
                alt=""
                fill
                sizes="144px"
                className="object-contain p-2.5"
              />
            </a>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                Supported by
              </p>
              <h2
                id="grant-heading"
                className="mt-1.5 text-xl font-semibold text-foreground sm:text-2xl"
              >
                {project.grant.funder}
              </h2>
              <p className="mt-1.5 max-w-3xl leading-6 text-muted-foreground sm:leading-7">
                Grant awarded in {project.grant.year} for{" "}
                <span className="italic">{project.grant.grantTitle}</span>.
              </p>
              <a
                href={project.grant.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                See it in the MBZ grant explorer
                <span className="sr-only"> (opens in a new tab)</span>
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sections below: top and bottom padding scale with the visible height, so each one fits
          a laptop screen. */}
      <section className="px-5 py-[clamp(3rem,9svh,7rem)] sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <h2 className={`${sectionTitleClass} text-foreground`}>
              Why fireflies, and why Pokhara?
            </h2>
          </div>
          <div className="space-y-5 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8 lg:leading-7">
            {project.whyFireflies.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="objectives-heading"
        className="bg-secondary px-5 py-[clamp(3rem,9svh,7rem)] sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Project objectives
          </p>
          <h2
            id="objectives-heading"
            className={`${sectionTitleClass} mt-4 max-w-3xl text-foreground`}
          >
            Three goals for the next twelve months
          </h2>
          <ol className="mt-[clamp(1.5rem,5svh,3rem)] grid gap-6 lg:grid-cols-3">
            {project.objectives.map((objective) => (
              <li
                key={objective.label}
                className="rounded-2xl border border-border bg-background p-6 lg:p-7"
              >
                <h3 className="text-xl font-semibold text-foreground">{objective.label}</h3>
                <p className="mt-2 text-sm font-semibold text-foreground">{objective.target}</p>
                <p className="mt-4 leading-7 text-muted-foreground">{objective.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="activities-heading"
        className="px-5 py-[clamp(3rem,9svh,7rem)] sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <h2 id="activities-heading" className={`${sectionTitleClass} max-w-3xl text-foreground`}>
            Conservation actions
          </h2>
          <div className="mt-[clamp(1.5rem,5svh,3rem)] grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {project.activities.map((activity, index) => {
              const Icon = activityIcons[index];
              return (
                <div
                  key={activity.title}
                  className="rounded-2xl border border-border bg-secondary p-6"
                >
                  <Icon aria-hidden="true" className="size-6 text-primary" />
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{activity.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{activity.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story on top, the three photo strips side by side underneath, so the section fits one
          laptop screen instead of stacking the strips into a tall column. */}
      <section className="bg-secondary px-5 py-[clamp(3rem,9svh,7rem)] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                How it began
              </p>
              <h2 className={`${sectionTitleClass} mt-4 text-foreground`}>
                From a viral post to a firefly project
              </h2>
            </div>
            <div>
              <p className="text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                {project.origin.body}
              </p>
              <Link
                href={project.origin.blogHref}
                className="mt-4 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
              >
                Read the full story
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
          <div className="mt-[clamp(1.5rem,5svh,3rem)] grid gap-4 sm:grid-cols-3 sm:items-start">
            {project.origin.photos.map((photo) => (
              <figure key={photo.src}>
                <Image
                  src={photo.src}
                  alt=""
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="h-auto w-full rounded-xl"
                />
                <figcaption className="mt-1.5 text-sm leading-5 text-muted-foreground">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Key figures and the team close the page. Spacing, number size and card padding scale
          with the visible height (svh), so the section fits a laptop screen. */}
      <section
        aria-label="Project at a glance"
        className="px-5 py-[clamp(3rem,9svh,7rem)] sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-[clamp(1.5rem,5svh,3rem)]">
          <ul aria-label="Key figures" className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {project.facts.map((fact) => (
              <li
                key={fact.label}
                className="rounded-2xl border border-border px-4 py-[clamp(0.75rem,2.2svh,1.25rem)] text-center sm:px-5"
              >
                <span className="block text-[clamp(1.75rem,4.5svh,2.5rem)] font-semibold leading-none tabular-nums text-primary">
                  {fact.value}
                </span>
                <span className="mt-[clamp(0.375rem,1.2svh,0.75rem)] block text-sm leading-5 text-muted-foreground">
                  {fact.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="border-t border-border pt-[clamp(1.5rem,5svh,3rem)]">
            <h2
              id="team-heading"
              className="text-center text-sm font-bold uppercase tracking-[0.2em] text-primary"
            >
              The project team
            </h2>
            <ul
              aria-labelledby="team-heading"
              className="mt-[clamp(0.625rem,1.8svh,1rem)] grid gap-3 sm:grid-cols-3 sm:gap-4"
            >
              {project.team.map((person) => {
                const card = (
                  <>
                    <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                      {person.name}
                    </h3>
                    <p className="mt-0.5 text-muted-foreground">{person.role}</p>
                  </>
                );
                const cardClass =
                  "block h-full rounded-2xl border border-border bg-secondary px-5 py-[clamp(0.625rem,2svh,1.25rem)] text-center sm:px-6";

                return (
                  <li key={person.name}>
                    {"href" in person ? (
                      <Link
                        href={person.href}
                        className={`${cardClass} transition-colors hover:border-primary`}
                      >
                        {card}
                      </Link>
                    ) : (
                      <div className={cardClass}>{card}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* The same closing band as the other pages. */}
      <FooterStayAhead />
    </main>
  );
}
