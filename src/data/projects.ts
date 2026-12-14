import type { Project } from "@/types/project";

export const featuredProjects = [
  {
    slug: "application-avant-vente",
    title: "Application web d’avant-vente",
    context: "Professionnel",
    category: "Application web",
    summary:
      "Un outil avec lequel le chargé d’affaires compose, avec le client, une démo sur mesure, module par module.",
    role: "Développement mené seul, pendant mon CDI.",
    technologies: ["Next.js", "React"],
  },
  {
    slug: "suivi-qualite-rivets",
    title: "Suivi qualité des rivets en temps réel",
    context: "Professionnel",
    category: "Logiciel industriel",
    summary:
      "Une application desktop qui suit la qualité des rivets en temps réel : une dizaine de modules, dont les caméras, les graphiques et la réception de données.",
    challenge:
      "Afficher des mesures en temps réel sans bloquer l’interface, et garder un historique exploitable par le service qualité.",
    role: "Développée pendant mon alternance, dans une équipe de 3 à 4 personnes. J’ai conçu et mis en place la gestion des comptes utilisateurs et des licences.",
    technologies: ["C# / .NET", "WPF", "MVVM", "SQL"],
  },
  {
    slug: "site-vitrine-3d",
    title: "Site vitrine animé en 3D",
    context: "Professionnel",
    category: "Web et animation",
    summary:
      "Un site de présentation en Next.js dont les animations 3D et les transitions suivent le scroll.",
    challenge:
      "Rendre des scènes WebGL fluides sur mobile tout en gardant un bon référencement.",
    role: "Développement en quasi-autonomie, design de plusieurs pages et animations 3D.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Three.js", "GSAP"],
  },
  {
    slug: "roguelike-godot",
    title: "Jeu vidéo roguelike 2D",
    context: "Personnel",
    category: "Jeu vidéo, en cours de développement",
    summary: "Un roguelike en 2D que je développe sous Godot.",
    technologies: ["Godot"],
  },
  {
    slug: "rimcolony-manager",
    title: "RimColony Manager",
    context: "Personnel",
    category: "Application full stack",
    summary:
      "Une application pour gérer les colons d’une partie de RimWorld : compétences, priorités de travail et affectations.",
    challenge:
      "Modéliser des données très liées entre elles et garder une interface rapide à utiliser.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Vitest",
      "Playwright",
    ],
  },
  {
    slug: "palletisation-apprentissage-renforcement",
    title: "Palettisation par apprentissage par renforcement",
    context: "Personnel",
    category: "Intelligence artificielle",
    summary:
      "Un agent entraîné à placer des colis sur une palette de façon compacte et stable.",
    challenge:
      "Concevoir l’environnement, la fonction de récompense et les métriques de qualité du placement.",
    technologies: ["Python", "Gymnasium", "Stable-Baselines3", "PPO"],
  },
] satisfies readonly Project[];
