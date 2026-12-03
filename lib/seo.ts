import type { Metadata } from "next";
import { siteConfig, siteIcons } from "@/lib/site";

/** Separator between page name and site name in browser tabs. */
export const titleSeparator = " │ ";

function documentTitle(pageTitle: string) {
  return `${pageTitle}${titleSeparator}${siteConfig.name}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  /** Omit for pages that shouldn't claim a canonical URL (e.g. not-found branches). */
  path?: string;
  noIndex?: boolean;
  /** Use site name only — for homepage SERP title matching branded site name. */
  siteNameTitle?: boolean;
  /** A wide photo shown as-is when the link is shared (blog and news covers). */
  image?: string | null;
  /** A picture placed beside the title on the branded share card (project art, covers, portraits). */
  cardImage?: string | null;
  /** "contain" for logos and book covers that must not be cropped. */
  cardFit?: "cover" | "contain";
};

/** URL of the branded share card for a page with no wide photo of its own. */
export function shareCardUrl(title: string, image?: string | null, fit?: "cover" | "contain") {
  const params = new URLSearchParams({ title });
  if (image) params.set("image", image);
  if (fit === "contain") params.set("fit", "contain");
  return `/og?${params.toString()}`;
}

export function pageMetadata({
  title,
  description,
  path,
  noIndex = false,
  siteNameTitle = false,
  image,
  cardImage,
  cardFit,
}: PageMetaInput): Metadata {
  const url = path === undefined ? undefined : `${siteConfig.url}${path}`;
  const imagePath =
    image ?? shareCardUrl(siteNameTitle ? siteConfig.tagline : title, cardImage, cardFit);
  const ogImage = imagePath.startsWith("http") ? imagePath : `${siteConfig.url}${imagePath}`;
  const fullTitle = siteNameTitle ? siteConfig.name : documentTitle(title);

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    applicationName: siteConfig.name,
    icons: siteIcons,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "website",
      locale: "en_NP",
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}
