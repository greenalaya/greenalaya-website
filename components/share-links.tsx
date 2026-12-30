type ShareLinksProps = {
  /** The line above the buttons, e.g. "Share this story". */
  label: string;
  title: string;
  /** Full address of the page being shared. */
  url: string;
};

const linkClass =
  "inline-flex min-h-11 items-center justify-center rounded-lg bg-secondary px-3 transition hover:bg-accent";

/**
 * Share buttons. On phones each is as wide as its own name, side by side; on laptops, in the
 * narrow side card, they are three centred rows.
 */
export function ShareLinks({ label, title, url }: ShareLinksProps) {
  const sharedUrl = encodeURIComponent(url);

  return (
    <div className="lg:text-center">
      <p className="text-[0.7rem] font-bold uppercase leading-5 tracking-[0.18em] text-muted-foreground">
        {label}
      </p>
      <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold text-primary lg:grid">
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${sharedUrl}`}
          target="_blank"
          rel="noreferrer"
          className={linkClass}
        >
          Facebook
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${sharedUrl}`}
          target="_blank"
          rel="noreferrer"
          className={linkClass}
        >
          LinkedIn
        </a>
        <a
          href={`mailto:?subject=${encodeURIComponent(title)}&body=${sharedUrl}`}
          className={linkClass}
        >
          Email
        </a>
      </div>
    </div>
  );
}
