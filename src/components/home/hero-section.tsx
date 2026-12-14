import Image from "next/image";
import Link from "next/link";
import { DownloadSimpleIcon } from "@phosphor-icons/react/ssr";

import { profileConfig } from "@/config/profile";

export function HeroSection() {
  return (
    <section id="accueil" aria-labelledby="hero-title" className="scroll-mt-16">
      <div className="border-b border-line bg-card">
        <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] lg:gap-18 lg:py-18">
          <div>
            <h1
              id="hero-title"
              className="text-[2.625rem] leading-[1.1] tracking-tight sm:text-[3.5rem]"
            >
              {profileConfig.name}
            </h1>
            <p className="mt-5 text-[1.375rem] leading-8 font-medium before:mb-5 before:block before:h-[3px] before:w-10 before:bg-accent">
              {profileConfig.role}
            </p>
            <p className="mt-4 max-w-xl text-lg leading-[1.875rem] text-muted">
              {profileConfig.introduction}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#contact" className="button button-primary">
                Me contacter
              </Link>
              <a href={profileConfig.cvUrl} download className="button">
                <DownloadSimpleIcon aria-hidden="true" className="size-4" />
                Télécharger le CV
              </a>
            </div>
          </div>

          {/* The portrait is cropped from a landscape photo, so it needs a wider source. */}
          <Image
            src="/loic-lecointe.jpg"
            alt="Portrait de Loïc Lecointe, souriant, dans un atelier"
            width={1077}
            height={808}
            priority
            sizes="(min-width: 1024px) 37rem, 145vw"
            className="aspect-[1/1.08] w-full rounded-xl object-cover object-[24%_30%]"
          />
        </div>
      </div>

      <div className="border-b border-line">
        <dl className="container-page grid gap-4 py-6 md:grid-cols-[1.2fr_1.2fr_0.6fr] md:gap-8">
          {profileConfig.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="mt-1 leading-6 font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
