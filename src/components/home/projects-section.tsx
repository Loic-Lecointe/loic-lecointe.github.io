import { ProjectCard } from "@/components/home/project-card";
import {
  PresalesDiagram,
  RivetsDiagram,
} from "@/components/home/project-diagrams";
import { Section } from "@/components/home/section";
import { otherProjects, presalesProject, rivetsProject } from "@/data/projects";

export function ProjectsSection() {
  return (
    <Section id="projets" title="Projets">
      <div className="space-y-6">
        <ProjectCard project={presalesProject} diagram={<PresalesDiagram />} />
        <ProjectCard project={rivetsProject} diagram={<RivetsDiagram />} />
        <div className="grid gap-6 lg:grid-cols-2">
          {otherProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
      <p className="mt-8 max-w-2xl text-body">
        En ce moment, j’apprends aussi le développement de jeux vidéo avec{" "}
        <strong className="font-semibold">Lullwake</strong>, un roguelike 2D
        sous Godot qui en est à ses débuts.
      </p>
    </Section>
  );
}
