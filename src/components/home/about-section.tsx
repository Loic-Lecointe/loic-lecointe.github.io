import { Section } from "@/components/home/section";
import { profileConfig } from "@/config/profile";
import { educationEntries } from "@/data/education";

const headingClass = "mb-2 text-[1.0625rem] text-ink";

export function AboutSection() {
  return (
    <Section id="a-propos" title="À propos">
      <p className="max-w-3xl text-[1.1875rem] leading-[1.875rem] lg:text-[1.375rem] lg:leading-[2.125rem]">
        {profileConfig.about}
      </p>
      <div className="mt-10 grid gap-8 border-t border-line pt-8 text-base leading-6 text-body md:grid-cols-3">
        <div>
          <h3 className={headingClass}>Formation</h3>
          <ul className="space-y-2">
            {educationEntries.map((entry) => (
              <li key={entry.id}>
                {entry.degree}
                <span className="block text-muted">{entry.period}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={headingClass}>Langues</h3>
          <p>Français, langue maternelle</p>
          <p className="mt-1">Anglais B1, lu et écrit</p>
        </div>
        <div>
          <h3 className={headingClass}>En dehors du travail</h3>
          <p>Natation, musculation et basket</p>
          <p className="mt-1">Batterie en autodidacte, jeux vidéo</p>
        </div>
      </div>
    </Section>
  );
}
