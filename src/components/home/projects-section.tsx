import Image from "next/image";

import { ProjectCard } from "@/components/home/project-card";
import { PresalesDemo, RivetsDemo } from "@/components/home/project-demos";
import { Section } from "@/components/home/section";
import {
  lullwakeProject,
  presalesProject,
  rimcolonyProject,
  rivetsProject,
  showcaseProject,
} from "@/data/projects";

const groupTitleClass = "mb-5 text-xl leading-7 lg:text-2xl";
const imageClass = "aspect-[16/10] w-full border-b border-line object-cover";
const imageSizes = "(min-width: 1024px) 36rem, 92vw";

export function ProjectsSection() {
  return (
    <Section
      id="projets"
      title="Projets"
      lead="Les applications d’entreprise sont confidentielles. Je les présente avec des modèles simplifiés, à essayer directement ici."
      tone="tinted"
    >
      <h3 className={groupTitleClass}>En entreprise</h3>
      <div className="space-y-6">
        <ProjectCard project={presalesProject} visual={<PresalesDemo />} />
        <ProjectCard project={rivetsProject} visual={<RivetsDemo />} />
        <ProjectCard project={showcaseProject} />
      </div>

      <h3 className={`mt-14 lg:mt-18 ${groupTitleClass}`}>
        Projets personnels
      </h3>
      <div className="grid gap-6 lg:grid-cols-2">
        <ProjectCard
          project={rimcolonyProject}
          layout="tall"
          visual={
            <Image
              src="/rimcolony.webp"
              alt="Vue d’ensemble d’une colonie dans RimColony : colons actifs, objectifs, stocks critiques et ressources suivies"
              width={1920}
              height={1290}
              sizes={imageSizes}
              className={`${imageClass} object-top`}
            />
          }
        />
        <ProjectCard
          project={lullwakeProject}
          layout="tall"
          visual={
            <Image
              src="/lullwake.webp"
              alt="Le Dispensaire de Lullwake : un personnage debout parmi des lits de dormeurs, éclairés à la bougie"
              width={1800}
              height={930}
              sizes={imageSizes}
              className={imageClass}
            />
          }
        />
      </div>
    </Section>
  );
}
