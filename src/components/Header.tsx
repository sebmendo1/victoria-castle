"use client";

import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_ITEMS = [
  {
    href: "#top",
    label: "Intro",
    icon: (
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
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    href: "#work",
    label: "Selected work",
    icon: (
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
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    href: "#experience",
    label: "Experience",
    icon: (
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
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    href: "#contact",
    label: "Contact",
    icon: (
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
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
] as const;

const SECTION_IDS = ["top", "work", "experience", "contact"] as const;

function getScrollOffset() {
  const main = document.querySelector("main.page-top");
  if (!main) return 120;
  return parseFloat(getComputedStyle(main).paddingTop) || 120;
}

export function Header() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    function updateActive() {
      const offset = getScrollOffset();
      let index = 0;

      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const section = document.getElementById(SECTION_IDS[i]);
        if (!section) continue;

        if (section.getBoundingClientRect().top <= offset) {
          index = i;
          break;
        }
      }

      setActiveIndex(index);
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("hashchange", updateActive);
    window.addEventListener("resize", updateActive, { passive: true });

    const delayed = window.setTimeout(updateActive, 350);

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("hashchange", updateActive);
      window.removeEventListener("resize", updateActive);
      window.clearTimeout(delayed);
    };
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed left-1/2 z-50 -translate-x-1/2 top-[var(--nav-top)]"
    >
      <div className="nav-enter flex items-center rounded-full border border-hairline bg-nav-pill-bg p-1 backdrop-blur-md">
        <div className="relative flex">
          <div
            className="nav-indicator pointer-events-none absolute inset-y-0 left-0 z-[1] w-11 rounded-full bg-nav-active-bg"
            style={{ transform: `translateX(calc(${activeIndex} * 100%))` }}
            aria-hidden="true"
          />
          {NAV_ITEMS.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              aria-label={item.label}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => {
                setActiveIndex(index);
                window.setTimeout(() => {
                  window.dispatchEvent(new Event("scroll"));
                }, 350);
              }}
              className={`relative z-[2] flex h-11 w-11 items-center justify-center rounded-full transition-colors ${
                activeIndex === index
                  ? "text-fg-primary"
                  : "text-fg-tertiary hover:text-fg-muted"
              }`}
            >
              {item.icon}
            </a>
          ))}
        </div>
        <div className="mx-1 h-5 w-px bg-hairline" aria-hidden="true" />
        <ThemeToggle />
      </div>
    </nav>
  );
}
