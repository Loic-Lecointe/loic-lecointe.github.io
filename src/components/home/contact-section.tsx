import {
  DownloadSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react/ssr";

import { profileConfig } from "@/config/profile";

const linkClass = "button border-white/30 hover:border-white";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mt-20 scroll-mt-16 bg-ink py-16 text-white lg:mt-24 lg:py-18"
    >
      <div className="container-page">
        <h2
          id="contact-title"
          className="text-[1.75rem] leading-tight tracking-tight lg:text-[2.125rem]"
        >
          Discutons de votre équipe
        </h2>
        <p className="mt-3 text-white/75">
          Je suis basé à Loon-Plage, près de Dunkerque, et disponible
          immédiatement.
        </p>
        <a
          href={`mailto:${profileConfig.email}`}
          className="my-7 inline-block font-display text-[1.1875rem] font-semibold underline decoration-accent decoration-2 underline-offset-8 sm:text-[1.625rem]"
        >
          {profileConfig.email}
        </a>
        <div className="flex flex-wrap gap-3">
          <a href={profileConfig.cvUrl} download className={linkClass}>
            <DownloadSimpleIcon aria-hidden="true" className="size-4" />
            Télécharger le CV
          </a>
          <a
            href={profileConfig.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className={linkClass}
          >
            <LinkedinLogoIcon aria-hidden="true" className="size-4" />
            LinkedIn
          </a>
          <a
            href={profileConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className={linkClass}
          >
            <GithubLogoIcon aria-hidden="true" className="size-4" />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
