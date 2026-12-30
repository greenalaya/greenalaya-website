"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PdfPreviewModal } from "@/components/pdf-preview-modal";
import { PublicationCategoryTag } from "@/components/publication-category-tag";
import { PublicationMetadataSection } from "@/components/publication-metadata";
import { ShareLinks } from "@/components/share-links";
import type { PublicationDetail } from "@/lib/content/resources";
import { formatMonthYearParts } from "@/lib/format";
import { siteConfig } from "@/lib/site";
import { pageTitleClass } from "@/lib/typography";

type PublicationDetailContentProps = {
  publication: PublicationDetail;
  pdfSizeLabel: string | null;
  pageCount?: number;
};

function formatPostedDate(value: string | null) {
  const parts = formatMonthYearParts(value);
  return parts ? `Posted on ${parts.month}, ${parts.year}` : null;
}

export function PublicationDetailContent({
  publication,
  pdfSizeLabel,
  pageCount,
}: PublicationDetailContentProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const postedOn = formatPostedDate(publication.publishedDateIso);
  const publicationUrl = `${siteConfig.url}/publications/${publication.slug}`;

  return (
    <>
      <main className="bg-background px-5 pt-28 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        {/* Laptops: the share card sits beside the text, as on news and blog posts. */}
        <article className="mx-auto max-w-3xl lg:grid lg:max-w-[66rem] lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-12">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link
                    href="/publications"
                    className="-my-2.5 inline-flex min-h-11 items-center py-2.5 text-primary hover:underline"
                  >
                    Publications
                  </Link>
                </li>
              </ol>
            </nav>

            <header className="mt-8">
              <PublicationCategoryTag category={publication.category} className="mb-4" />
              <h1 className={`${pageTitleClass} text-foreground`}>{publication.title}</h1>
              {postedOn ? (
                <p className="mt-4 text-base italic text-muted-foreground">{postedOn}</p>
              ) : null}
            </header>

            {publication.abstract ? (
              <p className="mt-8 text-base leading-relaxed text-foreground sm:text-lg">
                {publication.abstract}
              </p>
            ) : null}

            <div className="mt-10">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={publication.coverImage}
                  alt={publication.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                  preload
                />
              </div>
            </div>

            {publication.metadata ? (
              <PublicationMetadataSection metadata={publication.metadata} />
            ) : null}

            <section aria-labelledby="publication-download-heading" className="mt-12">
              <h2 id="publication-download-heading" className="text-xl font-bold text-foreground">
                Download
              </h2>
              {pdfSizeLabel ? (
                <p className="mt-2 text-sm text-muted-foreground">{pdfSizeLabel}</p>
              ) : null}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={publication.pdfUrl}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#2e7d32] to-[#1b5e20] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-muted px-6 py-3.5 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:bg-accent hover:shadow-sm"
                >
                  Preview
                </button>
              </div>
            </section>
          </div>

          <aside
            aria-label="Share"
            className="mt-10 border-t border-border pt-6 lg:sticky lg:top-28 lg:mt-19 lg:h-fit lg:rounded-2xl lg:border lg:bg-card lg:p-5 lg:shadow-[0_14px_40px_rgba(13,55,22,0.06)]"
          >
            <ShareLinks
              label="Share this publication"
              title={publication.title}
              url={publicationUrl}
            />
          </aside>
        </article>
      </main>

      <PdfPreviewModal
        title={publication.title}
        pdfUrl={publication.pdfUrl}
        pageCount={pageCount}
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />
    </>
  );
}
