import Link from "next/link";

import { MobileNavigation } from "@/components/mobile-navigation";
import { navigationItems } from "@/config/navigation";
import { profileConfig } from "@/config/profile";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-card">
      <div className="container-page flex min-h-16 items-center justify-between gap-4">
        <Link
          href="/#accueil"
          className="font-display text-[1.0625rem] font-semibold"
        >
          {profileConfig.name}
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[0.9375rem]">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="py-2 text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <MobileNavigation />
      </div>
    </header>
  );
}
