import {
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react/ssr";

import { profileConfig } from "@/config/profile";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="dark-panel scroll-mt-16 bg-card py-18 text-ink lg:py-28"
    >
      <div className="container-page">
        <h2
          id="contact-title"
          className="max-w-3xl text-[2.25rem] leading-tight tracking-tight lg:text-[3.25rem]"
        >
          Vous recrutez un développeur&nbsp;?
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-7 text-body lg:text-xl lg:leading-8">
          Full stack, web ou front‑end, en CDI. J’habite à Loon-Plage, près de
          Dunkerque, et je suis disponible immédiatement.
        </p>
        <a
          href={`mailto:${profileConfig.email}`}
          className="button button-primary mt-9 sm:min-h-14 sm:px-7 sm:text-xl"
        >
          <EnvelopeSimpleIcon aria-hidden="true" className="size-5" />
          {profileConfig.email}
        </a>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={profileConfig.cvUrl} download className="button">
            <DownloadSimpleIcon aria-hidden="true" className="size-4" />
            Télécharger le CV
          </a>
          <a
            href={profileConfig.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="button"
          >
            <LinkedinLogoIcon aria-hidden="true" className="size-4" />
            LinkedIn
          </a>
          <a
            href={profileConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="button"
          >
            <GithubLogoIcon aria-hidden="true" className="size-4" />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
