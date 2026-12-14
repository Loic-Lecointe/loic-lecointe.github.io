import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  visual?: React.ReactNode;
  /** "wide" puts the visual beside the text, "tall" above it. */
  layout?: "wide" | "tall";
};

export function ProjectCard({
  project,
  visual,
  layout = "wide",
}: ProjectCardProps) {
  const isWide = layout === "wide";

  const details = (
    <div>
      <dl className="space-y-3 text-base leading-6">
        <div>
          <dt className="text-sm text-muted">Mon rôle</dt>
          <dd className="mt-0.5">{project.role}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">État</dt>
          <dd className="mt-0.5">{project.status}</dd>
        </div>
      </dl>
      <ul
        aria-label="Technologies"
        className="mt-5 flex flex-wrap gap-2 text-sm leading-5 font-medium"
      >
        {project.technologies.map((technology) => (
          <li key={technology} className="rounded-md bg-surface px-2.5 py-1">
            {technology}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <article
      id={project.slug}
      className={`scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-card ${
        isWide
          ? "grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-14 lg:p-12"
          : "flex flex-col"
      }`}
    >
      {!isWide && visual}
      <div className={isWide ? undefined : "p-5 sm:p-8"}>
        <h4 className="font-display text-2xl leading-8 font-semibold lg:text-[1.75rem] lg:leading-9">
          {project.title}
        </h4>
        <p className="mt-3 mb-6 text-body last:mb-0">{project.summary}</p>
        {visual && details}
        {project.codeUrl && (
          <a
            href={project.codeUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block py-2 font-medium underline decoration-accent decoration-2 underline-offset-4"
          >
            Voir le code sur GitHub
          </a>
        )}
      </div>
      {isWide && (visual ?? details)}
    </article>
  );
}
