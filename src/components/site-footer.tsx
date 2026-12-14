import { profileConfig } from "@/config/profile";

export function SiteFooter() {
  return (
    <footer className="dark-panel border-t border-line bg-card py-6 text-sm text-body">
      <div className="container-page flex flex-col gap-2 md:flex-row md:justify-between">
        <p>
          © {new Date().getFullYear()} {profileConfig.name}
        </p>
        <p>Conçu et développé avec Next.js et Tailwind CSS</p>
      </div>
    </footer>
  );
}
