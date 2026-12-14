"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { navigationItems } from "@/config/navigation";

export function DesktopNavigation() {
  const pathname = usePathname();
  const [currentId, setCurrentId] = useState("");

  useEffect(() => {
    // The band is a line across the middle: only one section can touch it.
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) {
          setCurrentId(current.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document
      .querySelectorAll("main > section[id]")
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <nav aria-label="Navigation principale" className="hidden lg:block">
      <ul className="flex items-center gap-7 text-[0.9375rem]">
        {navigationItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={
                pathname === "/" && item.href === `/#${currentId}`
                  ? "location"
                  : undefined
              }
              className="flex h-16 items-center border-y-3 border-transparent text-muted transition-colors hover:text-ink aria-[current]:border-b-accent aria-[current]:font-medium aria-[current]:text-ink"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
