"use client";

import { useEffect } from "react";

/** Gap between each block in the initial on-load cascade. */
const BLOCK_STAGGER_MS = 90;
/** Ceiling so a tall first screen never drags the cascade out. */
const MAX_BLOCK_DELAY_MS = 640;
/** Gap between words in the greeting. */
const WORD_STAGGER_MS = 55;
/** The greeting leads, so hold it back until the portrait is on its way in. */
const WORD_LEAD_IN_MS = 180;
/** Let the intro start first so the page frames itself around the content. */
const NAV_DELAY_MS = 300;
/** Give up waiting on the webfont rather than leaving the page blank. */
const FONT_TIMEOUT_MS = 700;

function isInViewport(el: Element): boolean {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
}

export function RevealController() {
  useEffect(() => {
    const blocks = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal"),
    );
    const words = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal-word"),
    );
    const nav = Array.from(document.querySelectorAll<HTMLElement>(".nav-enter"));
    const everything = [...blocks, ...words, ...nav];

    const reveal = (el: HTMLElement) => el.classList.add("is-visible");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      everything.forEach(reveal);
      return;
    }

    let cancelled = false;
    let observer: IntersectionObserver | undefined;

    // Animating while the webfont is still swapping causes text to reflow
    // mid-transition, so wait for it (bounded) before starting.
    const fontsReady: Promise<unknown> = document.fonts
      ? Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, FONT_TIMEOUT_MS)),
        ])
      : Promise.resolve();

    fontsReady.then(() => {
      if (cancelled) return;

      nav.forEach((el) => {
        el.style.setProperty("--nav-delay", `${NAV_DELAY_MS}ms`);
        reveal(el);
      });

      let step = 0;
      blocks.forEach((el) => {
        if (!isInViewport(el)) return;
        const delay = Math.min(step * BLOCK_STAGGER_MS, MAX_BLOCK_DELAY_MS);
        el.style.setProperty("--reveal-delay", `${delay}ms`);
        reveal(el);
        step += 1;
      });

      words.forEach((el, index) => {
        el.style.setProperty(
          "--word-delay",
          `${WORD_LEAD_IN_MS + index * WORD_STAGGER_MS}ms`,
        );
        reveal(el);
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            // Scroll reveals fire individually, so no cascade offset here.
            el.style.setProperty("--reveal-delay", "0ms");
            reveal(el);
            observer?.unobserve(el);
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -48px 0px" },
      );

      blocks.forEach((el) => {
        if (!el.classList.contains("is-visible")) observer?.observe(el);
      });
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, []);

  return null;
}
