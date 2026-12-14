import type { Project } from "@/types/project";

export const presalesProject: Project = {
  slug: "application-avant-vente",
  title: "Application d’avant-vente modulaire",
  summary:
    "Chaque client a des besoins différents. Plutôt que de repartir de zéro, le chargé d’affaires assemble et configure des modules réutilisables.",
  role: "Seul développeur : interface, base de données et connexion avec l’Active Directory de l’entreprise.",
  status: "Encore en développement à mon départ.",
  technologies: ["Next.js", "React", "TypeScript"],
};

export const rivetsProject: Project = {
  slug: "suivi-qualite-rivets",
  title: "Suivi qualité de rivets",
  summary:
    "Les opérateurs suivent en continu les rivets qui passent dans la machine : bons, mauvais, et pour quel défaut.",
  role: "Conception et développement en équipe, comptes utilisateurs et licences, organisation GitHub. La vision était gérée par un collègue.",
  status: "Livrée à un client.",
  technologies: ["C#", ".NET", "WPF", "MVVM"],
};

export const showcaseProject: Project = {
  slug: "site-vitrine",
  title: "Site vitrine de l’équipe",
  summary: "Présentation de l’équipe R&D avec des animations 3D au défilement.",
  role: "Seul développeur, design partagé avec un collègue.",
  status: "Développé, non publié.",
  technologies: ["Next.js", "Tailwind CSS", "Three.js", "GSAP"],
};

export const rimcolonyProject: Project = {
  slug: "rimcolony-manager",
  title: "RimColony Manager",
  summary:
    "Un tableau de bord pour mes parties de RimWorld. Il suit les colons et les stocks, et suggère qui affecter à quelle tâche selon ses compétences.",
  role: "Projet personnel.",
  status: "Prototype fonctionnel, en pause.",
  technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
  codeUrl: "https://github.com/Loic-Lecointe/RimColony",
};

export const lullwakeProject: Project = {
  slug: "lullwake",
  title: "Lullwake",
  summary:
    "Une ville ne se réveille plus. Le joueur entre dans les rêves des dormeurs, affronte leurs cauchemars et les ramène. Un action-RPG en vue isométrique, avec des donjons générés.",
  role: "Projet personnel, pour apprendre le développement de jeux vidéo.",
  status: "En cours : première boucle jouable, visuels provisoires.",
  technologies: ["Godot", "GDScript"],
};
