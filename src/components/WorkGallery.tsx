"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import type { SelectedWorkEntry } from "@/content/site-content";

// Card is min(27rem, 78vw); the two cross over at 554px.
const CARD_SIZES = "(max-width: 554px) 78vw, 432px";
const DIALOG_SIZES = "70vw";

/**
 * Renders the case-study image, or an empty slot when no image has been added
 * yet. The slot is intentionally styled rather than blank so an unfinished case
 * study still looks deliberate.
 */
function Visual({
  item,
  sizes,
  glyphSize,
}: {
  item: SelectedWorkEntry;
  sizes: string;
  glyphSize: number;
}) {
  if (item.image) {
    return (
      <Image
        src={item.image}
        alt={item.imageAlt ?? `${item.title} — ${item.company}`}
        fill
        sizes={sizes}
        className="object-cover"
      />
    );
  }

  return (
    <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-3 text-center">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={glyphSize}
        height={glyphSize}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-fg-tertiary"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="9" cy="9" r="1.75" />
        <path d="m21 15-4.5-4.5L7 21" />
      </svg>
      <span className="text-[11px] leading-4 text-fg-tertiary">
        {item.heroArtifact}
      </span>
    </span>
  );
}

function DetailRow({ term, children }: { term: string; children: string }) {
  return (
    <div>
      <dt className="text-fg-primary">{term}</dt>
      <dd className="text-fg-muted">{children}</dd>
    </div>
  );
}

/**
 * Each card owns its own dialog so every case study's copy stays in the
 * rendered HTML for crawlers, not just whichever one was opened last.
 */
function WorkCard({ item }: { item: SelectedWorkEntry }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setIsOpen(false);
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  // showModal() does not reliably stop the page behind from scrolling.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const open = () => {
    setIsOpen(true);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    dialogRef.current?.showModal();
  };

  return (
    <li className="work-card">
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="work-card-button focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <span className="work-visual block">
          <Visual item={item} sizes={CARD_SIZES} glyphSize={20} />
        </span>
        <span className="mt-3 block">
          <span className="block text-fg-primary">{item.title}</span>
          <span className="block text-fg-tertiary">{item.company}</span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="work-dialog"
        aria-labelledby={titleId}
        onClick={(event) => {
          // A click landing on the dialog itself is a click on the backdrop.
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div ref={scrollRef} className="work-dialog-scroll">
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-hairline bg-background px-5 py-4">
            <div className="min-w-0">
              <h3 id={titleId} className="text-fg-primary">
                {item.title}
              </h3>
              <p className="text-fg-tertiary">{item.company}</p>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close case study"
              className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-fg-tertiary transition-colors hover:text-fg-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="px-5 pb-6 pt-5">
            <div className="work-visual block">
              <Visual item={item} sizes={DIALOG_SIZES} glyphSize={28} />
            </div>

            <p className="section-label mt-5">{item.heroArtifact}</p>

            <dl className="mt-3 space-y-3">
              <DetailRow term="Problem">{item.problem}</DetailRow>
              <DetailRow term="Approach">{item.approach}</DetailRow>
              <DetailRow term="Result">{item.result}</DetailRow>
            </dl>
          </div>
        </div>
      </dialog>
    </li>
  );
}

export function WorkGallery({ items }: { items: SelectedWorkEntry[] }) {
  return (
    <ul className="work-strip">
      {items.map((item) => (
        <WorkCard key={item.title} item={item} />
      ))}
    </ul>
  );
}
