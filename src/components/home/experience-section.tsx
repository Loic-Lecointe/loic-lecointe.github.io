import { Section } from "@/components/home/section";
import { professionalExperiences } from "@/data/experiences";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      title="Expérience"
      lead="D’un audit de stage à une application livrée à un client, en trois étapes."
      tone="white"
    >
      <ol className="grid lg:grid-cols-3">
        {professionalExperiences.map((experience) => (
          <li
            key={experience.id}
            className="relative border-l-2 border-line-strong pb-12 pl-7 last:pb-0 lg:border-t-2 lg:border-l-0 lg:pt-9 lg:pr-10 lg:pb-0 lg:pl-0"
          >
            <span
              aria-hidden="true"
              className="career-line absolute inset-y-0 -left-0.5 w-0.5 origin-top-left bg-accent lg:inset-x-0 lg:-top-0.5 lg:bottom-auto lg:h-0.5 lg:w-auto lg:[--from-x:0] lg:[--from-y:1]"
            />
            <span
              aria-hidden="true"
              className="absolute top-1 -left-[0.6875rem] size-5 rounded-full border-4 border-card bg-accent ring-2 ring-ink lg:-top-[0.6875rem] lg:left-0"
            />
            <h3 className="text-2xl leading-8 lg:text-[1.75rem]">
              {experience.contract}
            </h3>
            <p className="mt-1 leading-6 font-medium">
              Développeur R&amp;D, {experience.company}
            </p>
            <p className="text-base leading-6 text-muted">
              {experience.period}
            </p>
            <p className="mt-4 text-body">{experience.story}</p>
            {experience.achievements.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-body marker:text-muted">
                {experience.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
