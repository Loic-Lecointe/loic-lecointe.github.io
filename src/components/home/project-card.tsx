import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  diagram?: React.ReactNode;
};

export function ProjectCard({ project, diagram }: ProjectCardProps) {
  const details = [
    { label: "Mon rôle", value: project.role },
    { label: "État", value: project.status },
    { label: "Technologies", value: project.technologies },
  ];

  return (
    <article
      className={`rounded-2xl border border-line bg-card p-5 ${
        diagram
          ? "grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14 lg:p-10"
          : "lg:p-8"
      }`}
    >
      <div>
        <h3 className="text-xl leading-7">{project.title}</h3>
        <p className="mt-3 text-body">{project.summary}</p>
        <dl className="mt-5 space-y-3">
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="text-sm text-muted">{detail.label}</dt>
              <dd className="mt-0.5 text-base leading-6">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {diagram}
    </article>
  );
}
