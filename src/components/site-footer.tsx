import { profileConfig } from "@/config/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/15 bg-ink py-6 text-sm text-white/75">
      <div className="container-page flex flex-col gap-2 md:flex-row md:justify-between">
        <p>
          © {new Date().getFullYear()} {profileConfig.name}
        </p>
        <p>Conçu et développé avec Next.js et Tailwind CSS</p>
      </div>
    </footer>
  );
}
