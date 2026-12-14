import Link from "next/link";

import { Section } from "@/components/home/section";
import { skillGroups, strengths } from "@/data/skills";

const chipClass = "rounded-lg border px-3 py-1.5 text-base leading-6";
const fluentClass = `${chipClass} border-chip bg-chip font-medium text-white`;
const practicedClass = `${chipClass} border-line-strong bg-card`;

export function SkillsSection() {
  return (
    <Section
      id="competences"
      title="Compétences"
      lead="De l’interface à la base de données, avec l’expérience du web et du logiciel industriel."
      tone="white"
    >
      <ul className="grid gap-8 lg:grid-cols-3">
        {strengths.map((strength) => (
          <li key={strength.title} className="border-t-3 border-accent pt-5">
            <h3 className="text-xl leading-7 lg:text-2xl lg:leading-8">
              {strength.title}
            </h3>
            <p className="mt-2 text-body">{strength.text}</p>
            <Link
              href={`/#${strength.project.slug}`}
              className="mt-2 inline-block py-1 font-medium underline decoration-accent decoration-2 underline-offset-4"
            >
              {strength.project.title}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-14 mb-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 lg:mt-18">
        <h3 className="text-xl leading-7 lg:text-2xl">Technologies</h3>
        <p
          aria-hidden="true"
          className="flex flex-wrap gap-x-6 gap-y-1 text-base"
        >
          <span className="flex items-center gap-2">
            <span className="size-4 rounded bg-chip" />À l’aise
          </span>
          <span className="flex items-center gap-2">
            <span className="size-4 rounded border border-line-strong bg-card" />
            Déjà pratiqué
          </span>
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="flex flex-col rounded-2xl bg-surface p-5 sm:p-7"
          >
            <h4 className="font-display text-xl leading-7 font-semibold">
              {group.title}
            </h4>
            <ul aria-label="À l’aise" className="mt-4 flex flex-wrap gap-2">
              {group.fluent.map((skill) => (
                <li key={skill} className={fluentClass}>
                  {skill}
                </li>
              ))}
            </ul>
            <ul
              aria-label="Déjà pratiqué"
              className="mt-2 mb-5 flex flex-wrap gap-2"
            >
              {group.practiced.map((skill) => (
                <li key={skill} className={practicedClass}>
                  {skill}
                </li>
              ))}
            </ul>
            <p className="mt-auto text-base leading-6 text-body">
              {group.proof}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
