import Image from "next/image";
import Link from "next/link";
import {
  BriefcaseIcon,
  CalendarCheckIcon,
  DownloadSimpleIcon,
  MapPinIcon,
} from "@phosphor-icons/react/ssr";

import {
  CameraPreview,
  CommunicationPreview,
  Rivet,
} from "@/components/home/project-art";
import { RimcolonyImage } from "@/components/home/rimcolony-image";
import { profileConfig } from "@/config/profile";
import {
  presalesProject,
  rimcolonyProject,
  rivetsProject,
} from "@/data/projects";
import type { Project } from "@/types/project";

const facts = [
  { Icon: BriefcaseIcon, text: profileConfig.contract },
  { Icon: MapPinIcon, text: profileConfig.location },
  { Icon: CalendarCheckIcon, text: profileConfig.availability },
];

type WorkLinkProps = {
  project: Project;
  /** What the project is, for a visitor who has never heard of it. */
  detail: string;
  className?: string;
  children: React.ReactNode;
};

function WorkLink({ project, detail, className, children }: WorkLinkProps) {
  return (
    <Link
      href={`/#${project.slug}`}
      className={`preview group flex flex-col overflow-hidden rounded-xl bg-white text-[#16233f] dark:bg-[#0e1626] dark:text-white ${className ?? ""}`}
    >
      {children}
      <span className="border-t border-[#d9e0ea] px-4 py-2.5 text-[0.9375rem] leading-5 dark:border-line">
        <span className="block font-medium underline-offset-4 group-hover:underline">
          {project.title}
        </span>
        <span className="mt-0.5 block text-sm text-[#586377] dark:text-muted">
          {detail}
        </span>
      </span>
    </Link>
  );
}

export function HeroSection() {
  return (
    <section
      id="accueil"
      aria-labelledby="hero-title"
      className="dark-panel scroll-mt-16 bg-card text-ink"
    >
      <div className="container-page grid items-center gap-12 py-14 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:py-16">
        <div>
          <div className="flex items-center gap-4">
            <Image
              src="/loic-lecointe.jpg"
              alt=""
              width={1077}
              height={808}
              sizes="10rem"
              className="size-16 rounded-full object-cover object-[16%_0%]"
            />
            <p className="leading-6">
              <span className="block font-semibold">{profileConfig.name}</span>
              <span className="text-body">{profileConfig.role}</span>
            </p>
          </div>
          <h1
            id="hero-title"
            className="mt-7 text-[2.375rem] leading-[1.08] tracking-tight sm:text-[3.25rem]"
          >
            {profileConfig.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-[1.875rem] text-body">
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

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] leading-6 text-body">
            {facts.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon aria-hidden="true" className="size-4.5 shrink-0" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <nav
          aria-label="Aperçu des projets"
          className="grid grid-cols-2 gap-3 sm:gap-4"
        >
          <WorkLink
            project={rimcolonyProject}
            detail="Application web personnelle, code public"
            className="col-span-2"
          >
            <RimcolonyImage
              alt=""
              fetchPriority="high"
              sizes="(min-width: 1024px) 38rem, 92vw"
              className="aspect-[16/9] w-full object-cover object-top"
            />
          </WorkLink>
          <WorkLink project={presalesProject} detail="Next.js et PostgreSQL">
            <span className="flex flex-1 flex-col justify-center gap-2 bg-[#edf1f7] p-4 dark:bg-[#213a5f]">
              <CameraPreview />
              <CommunicationPreview />
            </span>
          </WorkLink>
          <WorkLink project={rivetsProject} detail="Logiciel C# livré">
            <span className="flex flex-1 items-center bg-[#edf1f7] p-4 dark:bg-[#213a5f]">
              <span className="relative grid w-full grid-cols-3 py-3">
                <span className="rivet-check absolute inset-y-0 left-1/3 w-1/3 rounded-lg bg-accent" />
                <span className="relative">
                  <Rivet defect={null} />
                </span>
                <span className="relative">
                  <Rivet defect="tige tordue" />
                </span>
                <span className="relative">
                  <Rivet defect={null} />
                </span>
              </span>
            </span>
          </WorkLink>
        </nav>
      </div>
    </section>
  );
}
