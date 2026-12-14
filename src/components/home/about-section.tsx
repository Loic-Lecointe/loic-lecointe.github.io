import Image from "next/image";

import { Section } from "@/components/home/section";
import { profileConfig } from "@/config/profile";
import { educationEntries } from "@/data/education";

const headingClass = "mb-2 text-lg";

export function AboutSection() {
  return (
    <Section
      id="a-propos"
      title="À propos"
      lead={profileConfig.motto}
      tone="tinted"
    >
      <div className="grid items-start gap-10 lg:grid-cols-[22rem_1fr] lg:gap-16">
        <Image
          src="/loic-lecointe.jpg"
          alt="Loïc Lecointe, souriant, dans un atelier"
          width={1077}
          height={808}
          sizes="(min-width: 1024px) 34rem, 92vw"
          className="aspect-[4/3] w-full rounded-2xl object-cover object-[20%_30%] lg:aspect-square"
        />
        <div>
          <p className="max-w-2xl text-lg leading-8 text-body">
            {profileConfig.about}
          </p>
          <div className="mt-8 grid gap-8 border-t border-line pt-8 text-base leading-6 text-body sm:grid-cols-2">
            <div>
              <h3 className={`${headingClass} text-ink`}>Formation</h3>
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
              <h3 className={`${headingClass} text-ink`}>Langues</h3>
              <p>Français, langue maternelle</p>
              <p className="mt-1">Anglais B1, lu et écrit</p>
            </div>
            <div className="sm:col-span-2">
              <h3 className={`${headingClass} text-ink`}>Et à côté</h3>
              <ul className="space-y-1">
                <li>Je crée un jeu vidéo, Lullwake, avec Godot.</li>
                <li>J’héberge chez moi mon propre Home Assistant.</li>
                <li>Je joue de la batterie, apprise en autodidacte.</li>
                <li>Je pratique le basket, la natation et la musculation.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
