import { Section } from "@/components/home/section";
import { practicedSkills, skillGroups } from "@/data/skills";

export function SkillsSection() {
  return (
    <Section
      id="competences"
      title="Compétences"
      lead="Les technologies avec lesquelles je suis à l’aise, et où je les ai utilisées."
      tone="tinted"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="flex flex-col rounded-2xl border border-line bg-card p-6 lg:p-8"
          >
            <h3 className="text-lg leading-7 text-muted">{group.title}</h3>
            <ul className="mt-3 mb-8 font-display text-2xl leading-10 font-semibold lg:text-[1.75rem] lg:leading-11">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <p className="mt-auto border-t border-line pt-4 text-base leading-6 text-body">
              {group.proof}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-3 md:grid-cols-[12rem_1fr]">
        <h3 className="text-lg leading-8">Déjà pratiqué</h3>
        <ul className="flex flex-wrap gap-2 text-base leading-6">
          {practicedSkills.map((skill) => (
            <li
              key={skill}
              className="rounded-md border border-line-strong px-3 py-1"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
