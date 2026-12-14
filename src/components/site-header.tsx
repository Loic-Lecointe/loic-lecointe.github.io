import Link from "next/link";

import { DesktopNavigation } from "@/components/desktop-navigation";
import { MobileNavigation } from "@/components/mobile-navigation";
import { ThemeToggle } from "@/components/theme-toggle";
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

        <div className="flex items-center gap-3 lg:gap-6">
          <DesktopNavigation />
          <ThemeToggle />
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
