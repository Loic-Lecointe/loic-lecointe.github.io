"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ListIcon, XIcon } from "@phosphor-icons/react";

import { navigationItems } from "@/config/navigation";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerReference = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }

      setIsOpen(false);
      triggerReference.current?.focus();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function closeNavigation() {
    setIsOpen(false);
  }

  return (
    <div className="lg:hidden">
      <button
        ref={triggerReference}
        type="button"
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
        aria-label={
          isOpen
            ? "Fermer le menu de navigation"
            : "Ouvrir le menu de navigation"
        }
        className="inline-flex size-11 items-center justify-center rounded-lg border border-line-strong transition-colors hover:border-ink"
        onClick={() => {
          setIsOpen((currentValue) => !currentValue);
        }}
      >
        {isOpen ? (
          <XIcon aria-hidden="true" className="size-5" />
        ) : (
          <ListIcon aria-hidden="true" className="size-5" />
        )}
      </button>

      {isOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="absolute inset-x-0 top-full border-b border-line bg-card shadow-lg"
        >
          <ul className="container-page grid gap-1 py-4">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg py-3 font-medium transition-colors hover:text-muted"
                  onClick={closeNavigation}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
