"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist/legacy/build/pdf.mjs";

// Phone browsers cannot show a PDF inside an <iframe>, so on phones the preview
// draws each page with PDF.js instead. The legacy build also runs on older phones.
// This file is only loaded when a phone opens a preview.

let workerPort: Worker | null = null;

async function loadPdfjs() {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  if (!workerPort) {
    workerPort = new Worker(
      new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs", import.meta.url),
      { type: "module" },
    );
    pdfjs.GlobalWorkerOptions.workerPort = workerPort;
  }
  return pdfjs;
}

type PdfPageViewerProps = {
  pdfUrl: string;
  title: string;
};

export default function PdfPageViewer({ pdfUrl, title }: PdfPageViewerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [aspect, setAspect] = useState(1.414);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let destroy: (() => void) | undefined;

    loadPdfjs()
      .then(async (pdfjs) => {
        if (cancelled) return;
        const task = pdfjs.getDocument({ url: pdfUrl });
        // Destroying mid-load rejects with "Worker was terminated" in Safari; that is expected.
        destroy = () => void task.destroy().catch(() => {});
        const pdf = await task.promise;
        const first = (await pdf.getPage(1)).getViewport({ scale: 1 });
        if (cancelled) return;
        setAspect(first.height / first.width);
        setDoc(pdf);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [pdfUrl]);

  if (failed) {
    return (
      <p className="flex h-full items-center justify-center p-6 text-center text-sm text-muted-foreground">
        The preview could not be loaded. Use the download button below to read the PDF.
      </p>
    );
  }

  if (!doc) {
    return (
      <p
        role="status"
        className="flex h-full items-center justify-center p-6 text-sm text-muted-foreground"
      >
        Loading preview…
      </p>
    );
  }

  return (
    <div ref={scrollRef} className="h-full overflow-y-auto bg-muted p-2">
      <div className="flex flex-col gap-2">
        {Array.from({ length: doc.numPages }, (_, index) => (
          <PdfPage
            key={index}
            doc={doc}
            pageNumber={index + 1}
            fallbackAspect={aspect}
            scrollRoot={scrollRef}
            label={`${title}, page ${index + 1} of ${doc.numPages}`}
          />
        ))}
      </div>
    </div>
  );
}

type PdfPageProps = {
  doc: PDFDocumentProxy;
  pageNumber: number;
  fallbackAspect: number;
  scrollRoot: React.RefObject<HTMLDivElement | null>;
  label: string;
};

function PdfPage({ doc, pageNumber, fallbackAspect, scrollRoot, label }: PdfPageProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [aspect, setAspect] = useState(fallbackAspect);
  const [near, setNear] = useState(pageNumber <= 2);

  // Draw only the pages near the visible part, and free the far ones, so a
  // long report does not use up a phone's memory.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {
      root: scrollRoot.current,
      rootMargin: "150% 0px",
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, [scrollRoot]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!canvas || !box) return;

    if (!near) {
      canvas.width = 0;
      canvas.height = 0;
      return;
    }

    let cancelled = false;
    let cancelRender: (() => void) | undefined;

    // getPage and render reject when the preview closes mid-draw; nothing to do then.
    doc
      .getPage(pageNumber)
      .then((page) => {
        if (cancelled) return;
        const base = page.getViewport({ scale: 1 });
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: (box.clientWidth / base.width) * pixelRatio });
        setAspect(base.height / base.width);
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        const task = page.render({ canvas, viewport });
        cancelRender = () => task.cancel();
        task.promise.catch(() => {});
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      cancelRender?.();
    };
  }, [doc, near, pageNumber]);

  return (
    <div
      ref={boxRef}
      className="w-full bg-white shadow-sm"
      style={{ aspectRatio: `1 / ${aspect}` }}
    >
      <canvas ref={canvasRef} role="img" aria-label={label} className="block h-full w-full" />
    </div>
  );
}
