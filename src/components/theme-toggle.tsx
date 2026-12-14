"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react";

const reducedMotion = "(prefers-reduced-motion: reduce)";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  const system = matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

  try {
    // Going back to the system theme means following the system again.
    if (next === system) {
      localStorage.removeItem("theme");
    } else {
      localStorage.setItem("theme", next);
    }
  } catch {
    // Storage can be blocked: the choice then lasts until the page is closed.
  }

  const apply = () => {
    root.dataset.theme = next;
  };
  if ("startViewTransition" in document && !matchMedia(reducedMotion).matches) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-line-strong transition-colors hover:border-ink"
    >
      <span className="dark:hidden">
        <MoonIcon aria-hidden="true" className="size-5" />
        <span className="sr-only">Passer en mode sombre</span>
      </span>
      <span className="hidden dark:inline">
        <SunIcon aria-hidden="true" className="size-5" />
        <span className="sr-only">Passer en mode clair</span>
      </span>
    </button>
  );
}
