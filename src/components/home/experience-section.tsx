import { Section } from "@/components/home/section";
import { professionalExperiences } from "@/data/experiences";

export function ExperienceSection() {
  return (
    <Section id="experience" title="Expérience">
      <ol>
        {professionalExperiences.map((experience) => (
          <li
            key={experience.id}
            className="grid gap-4 border-t border-line py-7 md:grid-cols-[13.75rem_1fr] md:gap-8"
          >
            <p className="text-[0.9375rem] leading-6 text-muted">
              <span className="block font-medium text-ink">
                {experience.contract}
              </span>
              {experience.period}
            </p>
            <div>
              <h3 className="text-xl leading-7">{experience.title}</h3>
              <ul className="mt-2 space-y-2 text-body">
                {experience.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="relative pl-5 before:absolute before:top-[0.8rem] before:left-0 before:h-0.5 before:w-2 before:bg-accent"
                  >
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
