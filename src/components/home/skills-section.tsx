import { Section } from "@/components/home/section";
import { skillLevels } from "@/data/skills";

export function SkillsSection() {
  return (
    <Section id="competences" title="Compétences">
      {skillLevels.map((level) => (
        <div
          key={level.title}
          className="grid gap-4 border-t border-line py-6 md:grid-cols-[13.75rem_1fr] md:gap-8"
        >
          <h3 className="text-xl leading-7">{level.title}</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
            {level.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  );
}
