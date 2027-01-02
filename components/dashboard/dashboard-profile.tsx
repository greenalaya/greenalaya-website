"use client";

import { Camera, ChevronDown, KeyRound, LogOut, Trash2 } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { cn } from "@/lib/utils";
import { dashboardActions, useDashboard } from "./dashboard-store";
import { Avatar } from "./dashboard-ui";

const actionClass =
  "flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 pointer-coarse:min-h-11 text-left text-sm font-semibold transition-colors hover:bg-[#4caf50]/15 disabled:opacity-60";

const PHOTO_SIZE = 256;

/** A small square JPEG. Drawing it again also leaves out hidden details, such as where it was taken. */
async function shrinkPhoto(file: File): Promise<string> {
  const picture = await createImageBitmap(file);
  const side = Math.min(picture.width, picture.height);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = PHOTO_SIZE;
  const context = canvas.getContext("2d")!;
  context.fillStyle = "#fff";
  context.fillRect(0, 0, PHOTO_SIZE, PHOTO_SIZE);
  context.imageSmoothingQuality = "high";
  // In a tall photo the face is usually above the middle.
  const left = (picture.width - side) / 2;
  const top = (picture.height - side) / 3;
  context.drawImage(picture, left, top, side, side, 0, 0, PHOTO_SIZE, PHOTO_SIZE);
  picture.close();
  return canvas.toDataURL("image/jpeg", 0.85);
}

/** The signed-in person, top right: who they are, their photo and password, sign out. */
export function DashboardProfile({ email }: { email: string | null }) {
  const { me } = useDashboard();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState<"photo" | "password" | null>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  async function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    setBusy("photo");
    try {
      await dashboardActions.setPhoto(await shrinkPhoto(file));
    } catch {
      dashboardActions.photoUnreadable();
    }
    input.value = ""; // so the same file can be chosen again
    setBusy(null);
  }

  async function changePassword() {
    if (!email) return;
    setBusy("password");
    await dashboardActions.changePassword(email);
    setBusy(null);
    setOpen(false);
    button.current?.focus();
  }

  return (
    <div
      ref={wrapper}
      className="relative shrink-0"
      onBlur={(event) => {
        // Tabbing out of the panel closes it. (A click on plain text has no new focus.)
        if (event.relatedTarget && !wrapper.current?.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-label={`Your profile, ${me.name}`}
        aria-expanded={open}
        aria-controls="dashboard-profile"
        onClick={() => setOpen(!open)}
        className={cn(
          "flex min-h-11 cursor-pointer items-center gap-2 rounded-full p-1 text-sm font-semibold transition-colors hover:bg-[#4caf50]/15 sm:pr-3",
          open && "bg-[#4caf50]/15",
        )}
      >
        <Avatar person={me} className="size-8 text-xs" />
        <span className="max-w-40 truncate max-sm:hidden">{me.name}</span>
        <ChevronDown
          aria-hidden
          className={cn("size-4 transition-transform max-sm:hidden", open && "rotate-180")}
        />
      </button>

      <section
        id="dashboard-profile"
        aria-label="Your profile"
        hidden={!open}
        className="absolute top-full right-0 z-40 mt-1.5 max-h-[calc(100svh-9rem)] w-64 max-w-[calc(100vw-2.5rem)] overflow-y-auto rounded-xl border border-home-line bg-home-surface p-1.5 shadow-[0_16px_40px_rgb(0_0_0/0.18)] dark:border-white/15"
      >
        <div className="flex items-center gap-2.5 p-2.5">
          <Avatar person={me} className="size-12 text-lg" />
          <div className="min-w-0">
            <p className="leading-snug font-semibold break-words">{me.name}</p>
            <p className="text-xs break-all text-home-muted">{email}</p>
            <p className="mt-1 w-fit rounded-full bg-status-completed-bg px-2 py-0.5 text-xs font-bold text-status-completed-fg">
              {me.role}
            </p>
          </div>
        </div>
        <div className="border-t border-home-line pt-1.5 dark:border-white/15">
          <input
            ref={fileInput}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label="Profile photo"
            hidden
            onChange={choosePhoto}
          />
          <button
            type="button"
            disabled={busy !== null}
            onClick={() => fileInput.current?.click()}
            className={actionClass}
          >
            <Camera aria-hidden className="size-4 text-home-accent" />
            {busy === "photo" ? "Saving…" : me.photo ? "Change photo" : "Add a photo"}
          </button>
          {me.photo ? (
            <button
              type="button"
              disabled={busy !== null}
              onClick={() => dashboardActions.setPhoto(null)}
              className={actionClass}
            >
              <Trash2 aria-hidden className="size-4 text-home-accent" />
              Remove photo
            </button>
          ) : null}
          <button
            type="button"
            disabled={busy !== null}
            onClick={changePassword}
            className={actionClass}
          >
            <KeyRound aria-hidden className="size-4 text-home-accent" />
            {busy === "password" ? "Sending a link…" : "Change password"}
          </button>
          <button type="button" onClick={dashboardActions.signOut} className={actionClass}>
            <LogOut aria-hidden className="size-4 text-home-accent" />
            Sign out
          </button>
        </div>
      </section>
    </div>
  );
}
