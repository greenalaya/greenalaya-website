"use client";

import { MailCheck, UserCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { HomeHeroTree } from "@/components/home/home-hero-tree";
import {
  homeArrowLinkClass,
  homeButtonClass,
  homeContainerClass,
  homeHeroPanelClass,
  homeMeadowSkyClass,
} from "@/components/home/home-styles";
import { Input } from "@/components/ui/input";
import { pageTitleClass } from "@/lib/typography";
import { cn } from "@/lib/utils";
import {
  afterSignIn,
  useDashboardSnapshot,
  dashboardActions,
  type SignInResult,
} from "./dashboard-store";
import { dashboardFieldClass, dashboardLabelClass } from "./dashboard-ui";

const problems: Record<Exclude<SignInResult, "done">, string> = {
  wrong: "That email or password isn’t right. First time here? Choose a password below.",
  "too-soon": "Too many tries just now. Wait a minute, then try again.",
  weak: "That password is too easy to guess. Choose a longer one.",
  failed: "That didn’t work. Check your internet connection and try again.",
};

const panelTitleClass = "text-2xl font-semibold text-home-ink";
const textButtonClass = cn(homeArrowLinkClass, "cursor-pointer underline underline-offset-4");

export function DashboardLoading() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-home-ground pt-18 text-home-muted">
      <p role="status">Loading the dashboard…</p>
    </main>
  );
}

/** The homepage's sky and tree, with a card on the right: the way in, and what to show when it fails. */
function DashboardWelcome({ children }: { children: ReactNode }) {
  return (
    <main
      className={cn(
        homeMeadowSkyClass,
        "relative flex min-h-svh items-center overflow-hidden pt-18 dark:bg-home-ground dark:bg-none",
      )}
    >
      <HomeHeroTree className="pointer-events-none absolute bottom-0 left-[46%] hidden h-[min(84%,44rem)] -translate-x-1/2 lg:block" />
      <div
        className={cn(
          homeContainerClass,
          "relative z-10 grid items-center gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)]",
        )}
      >
        <div className="lg:max-w-[24rem]">
          <h1 className={cn(pageTitleClass, "text-home-ink")}>Our projects, in one place</h1>
          <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-home-ink">
            See how each project is going, what is due next, and share what you have done.
          </p>
        </div>
        <section className={cn(homeHeroPanelClass, "p-5 text-home-ink sm:p-7")}>{children}</section>
      </div>
    </main>
  );
}

function Problem({ children }: { children: string }) {
  return children ? (
    <p
      role="alert"
      className="mb-4 rounded-lg bg-status-ongoing-bg px-4 py-3 text-sm font-semibold text-status-ongoing-fg"
    >
      {children}
    </p>
  ) : null;
}

function Field({
  label,
  hint,
  ...input
}: { label: string; hint?: string; id: string } & ComponentProps<typeof Input>) {
  return (
    <div className="mt-4">
      <label htmlFor={input.id} className={dashboardLabelClass}>
        {label}
      </label>
      <Input
        required
        aria-describedby={hint ? `${input.id}-hint` : undefined}
        className={dashboardFieldClass}
        {...input}
      />
      {hint ? (
        <p id={`${input.id}-hint`} className="mt-1.5 text-sm text-home-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

const emailField = (
  <Field
    label="Email"
    id="sign-in-email"
    name="email"
    type="email"
    maxLength={254}
    autoComplete="username"
    spellCheck={false}
  />
);

/** A form with one button that waits for an answer and shows what went wrong. */
function WelcomeForm({
  button,
  busy,
  problem = "",
  onSend,
  children,
}: {
  button: string;
  busy: string;
  /** Shown until the form is first sent. */
  problem?: string;
  /** Answers with a problem to show, or nothing when it worked. */
  onSend: (field: (name: string) => string) => Promise<string | void>;
  children: ReactNode;
}) {
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState(problem);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = new FormData(event.currentTarget);
    setSending(true);
    setMessage("");
    const answer = await onSend((name) => String(form.get(name) ?? ""));
    setSending(false);
    setMessage(answer ?? "");
  }

  return (
    <form onSubmit={onSubmit} className="mt-4">
      <Problem>{message}</Problem>
      {children}
      <button
        type="submit"
        disabled={sending}
        className={cn(homeButtonClass, "mt-5 w-full cursor-pointer disabled:opacity-60")}
      >
        {sending ? busy : button}
      </button>
    </form>
  );
}

type View = "sign-in" | "link" | "request" | "link-sent" | "requested";

/**
 * The way in: email and password; a link by email for a first or forgotten password; and asking
 * the admin for access.
 */
function SignInForms({ linkProblem }: { linkProblem: boolean }) {
  const [view, setView] = useState<View>(linkProblem ? "link" : "sign-in");
  const [email, setEmail] = useState("");

  const goTo = (next: View, label: string) => (
    <button type="button" onClick={() => setView(next)} className={textButtonClass}>
      {label}
    </button>
  );

  if (view === "link-sent" || view === "requested") {
    const Icon = view === "requested" ? UserCheck : MailCheck;
    return (
      <DashboardWelcome>
        <div role="status">
          <Icon aria-hidden className="size-9 text-home-accent" />
          <h2 className={cn(panelTitleClass, "mt-3")}>
            {view === "requested" ? "Request sent" : "Check your email"}
          </h2>
          {view === "requested" ? (
            <p className="mt-3 leading-relaxed break-words">
              An admin will look at it. Once they approve, we’ll email <strong>{email}</strong> a
              link to choose a password.
            </p>
          ) : (
            <>
              <p className="mt-3 leading-relaxed break-words">
                If an admin has approved <strong>{email}</strong>, a link to choose a password is on
                its way. It works once, for one hour.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-home-muted">
                Nothing after a few minutes? Look in your spam folder, check the spelling, or
                request access.
              </p>
            </>
          )}
        </div>
        <div className="mt-3">{goTo("sign-in", "Back to sign-in")}</div>
      </DashboardWelcome>
    );
  }

  if (view === "link") {
    return (
      <DashboardWelcome>
        <h2 className={panelTitleClass}>Choose a password</h2>
        <p className="mt-2 leading-relaxed text-home-muted">
          For your first time, or if you forgot it. We’ll email you a link.
        </p>
        <WelcomeForm
          key="link"
          button="Email me a link"
          busy="Sending…"
          problem={
            linkProblem ? "That link has expired or was already used. Ask for a new one." : ""
          }
          onSend={async (field) => {
            const address = field("email").trim();
            const result = await dashboardActions.sendLink(address);
            if (result !== "done") return problems[result];
            setEmail(address);
            setView("link-sent");
          }}
        >
          {emailField}
        </WelcomeForm>
        <div className="mt-3">{goTo("sign-in", "Back to sign-in")}</div>
      </DashboardWelcome>
    );
  }

  if (view === "request") {
    return (
      <DashboardWelcome>
        <h2 className={panelTitleClass}>Request access</h2>
        <p className="mt-2 leading-relaxed text-home-muted">
          For Greenalaya Nepal’s team. An admin approves each person.
        </p>
        <WelcomeForm
          key="request"
          button="Send request"
          busy="Sending…"
          onSend={async (field) => {
            const name = field("name").trim();
            const address = field("email").trim();
            if (!name) return "Enter your name.";
            const result = await dashboardActions.requestAccess(name, address);
            if (result !== "done") return problems.failed;
            setEmail(address);
            setView("requested");
          }}
        >
          <Field
            label="Full name"
            id="request-name"
            name="name"
            maxLength={80}
            autoComplete="name"
          />
          {emailField}
        </WelcomeForm>
        <div className="mt-3">{goTo("sign-in", "Back to sign-in")}</div>
      </DashboardWelcome>
    );
  }

  return (
    <DashboardWelcome>
      <h2 className={panelTitleClass}>Team sign-in</h2>
      <WelcomeForm
        key="sign-in"
        button="Sign in"
        busy="Signing in…"
        onSend={async (field) => {
          const result = await dashboardActions.signIn(field("email").trim(), field("password"));
          if (result !== "done") return problems[result];
        }}
      >
        {emailField}
        <Field
          label="Password"
          id="sign-in-password"
          name="password"
          type="password"
          autoComplete="current-password"
        />
      </WelcomeForm>
      <div className="mt-3 flex flex-col items-start">
        {goTo("link", "First time or forgot password?")}
        {goTo("request", "Request access")}
      </div>
    </DashboardWelcome>
  );
}

/** /signin: the dashboard sends people here while they are signed out, and this sends them back. */
export function DashboardSignIn() {
  const router = useRouter();
  const { status, linkProblem } = useDashboardSnapshot();
  const signedIn = status !== "loading" && status !== "signed-out";

  useEffect(() => {
    if (signedIn) router.replace(afterSignIn.path);
  }, [signedIn, router]);

  return status === "signed-out" ? <SignInForms linkProblem={linkProblem} /> : <DashboardLoading />;
}

/** After opening the emailed link: choose a password, then the dashboard opens. */
export function DashboardChoosePassword({ email }: { email: string | null }) {
  return (
    <DashboardWelcome>
      <h2 className={panelTitleClass}>Choose your password</h2>
      <p className="mt-2 leading-relaxed break-words text-home-muted">
        For <strong>{email}</strong>. Next time, sign in with this email and password.
      </p>
      <WelcomeForm
        button="Save password"
        busy="Saving…"
        onSend={async (field) => {
          if (field("password") !== field("again")) return "The two passwords don’t match.";
          const result = await dashboardActions.choosePassword(field("password"));
          if (result !== "done") return problems[result];
        }}
      >
        {/* Tells password managers whose password this is. */}
        <input type="hidden" name="username" autoComplete="username" value={email ?? ""} readOnly />
        <Field
          label="New password"
          id="new-password"
          name="password"
          type="password"
          minLength={10}
          maxLength={72}
          autoComplete="new-password"
          hint="At least 10 characters. A few unrelated words work well."
        />
        <Field
          label="New password again"
          id="new-password-again"
          name="again"
          type="password"
          maxLength={72}
          autoComplete="new-password"
        />
      </WelcomeForm>
    </DashboardWelcome>
  );
}

/** Signed in, but not (or no longer) on the team. */
export function DashboardNotOnTeam({ email }: { email: string | null }) {
  return (
    <DashboardWelcome>
      <h2 className={panelTitleClass}>You’re not on the team list</h2>
      <p className="mt-3 leading-relaxed break-words">
        You signed in as <strong>{email}</strong>, but this email can’t open the dashboard. Ask an
        admin to add you.
      </p>
      <button
        type="button"
        onClick={dashboardActions.signOut}
        className={cn(homeButtonClass, "mt-5 cursor-pointer")}
      >
        Sign out
      </button>
    </DashboardWelcome>
  );
}

/** Signed in, but the data could not be read. */
export function DashboardFailed({ notSetUp }: { notSetUp: boolean }) {
  return (
    <DashboardWelcome>
      <div role="alert">
        <h2 className={panelTitleClass}>
          {notSetUp ? "The database isn’t set up yet" : "The dashboard didn’t open"}
        </h2>
        <p className="mt-3 leading-relaxed">
          {notSetUp
            ? "You’re signed in, but some of the dashboard’s tables are missing. Run the latest supabase/phase13-dashboard.sql in the Supabase SQL Editor, then try again."
            : "Check your internet connection and try again. If it keeps happening, tell an admin."}
        </p>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <button
          type="button"
          onClick={dashboardActions.retry}
          className={cn(homeButtonClass, "cursor-pointer")}
        >
          Try again
        </button>
        <button type="button" onClick={dashboardActions.signOut} className={textButtonClass}>
          Sign out
        </button>
      </div>
    </DashboardWelcome>
  );
}
