"use client";

import { useEffect } from "react";

/** Gap between each block in the initial on-load cascade. */
const BLOCK_STAGGER_MS = 90;
/** Ceiling so a tall first screen never drags the cascade out. */
const MAX_BLOCK_DELAY_MS = 640;
/** Let the intro start first so the page frames itself around the content. */
const NAV_DELAY_MS = 300;
/** Give up waiting on the webfont rather than leaving the page blank. */
const FONT_TIMEOUT_MS = 700;

function isInViewport(el: Element): boolean {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
}

/** Safety net: never leave entrance-wrapped content permanently hidden. */
const REVEAL_FALLBACK_MS = 2500;

export function RevealController() {
  useEffect(() => {
    const blocks = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal"),
    );
    const nav = Array.from(document.querySelectorAll<HTMLElement>(".nav-enter"));
    const everything = [...blocks, ...nav];

    const reveal = (el: HTMLElement) => el.classList.add("is-visible");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      everything.forEach(reveal);
      return;
    }

    const fallbackTimer = window.setTimeout(() => {
      everything.forEach(reveal);
    }, REVEAL_FALLBACK_MS);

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
      window.clearTimeout(fallbackTimer);
      observer?.disconnect();
    };
  }, []);

  return null;
}
