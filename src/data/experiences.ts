import type { Experience } from "@/types/experience";

export const professionalExperiences = [
  {
    id: "bflex-cdi",
    period: "Août 2024 — sept. 2026",
    duration: "2 ans",
    role: "Développeur R&D",
    contract: "CDI",
    company: "BFlex-Techno",
    summary:
      "Embauché à l’issue de mon alternance pour développer les projets web de l’équipe, en parallèle de ses logiciels industriels.",
    responsibilities: [
      "Application web d’avant-vente en Next.js, développée seul : le chargé d’affaires compose avec le client une démo sur mesure, module par module.",
      "Site vitrine de l’équipe : développement en quasi-autonomie, design de plusieurs pages, animations 3D.",
      "Maintenance et évolutions d’une application WPF en architecture MVVM.",
      "Création d’objets Siemens WinCC Unified pour des interfaces opérateur (IHM).",
    ],
    environment: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "GSAP",
      "C# / WPF",
      "WinCC Unified",
      "Jira",
    ],
  },
  {
    id: "bflex-alternance",
    period: "Sept. 2023 — août 2024",
    duration: "1 an",
    role: "Développeur R&D",
    contract: "Alternance",
    company: "BFlex-Techno",
    summary:
      "Développement, dans une équipe de 3 à 4 personnes, d’une application de suivi qualité de rivets en temps réel.",
    responsibilities: [
      "Application WPF (MVVM) d’une dizaine de modules : caméras, graphiques, réception de données.",
      "Conception et mise en place de la gestion des comptes utilisateurs et des licences.",
      "Référent GitHub : règles et structure des dépôts, aide aux collègues débutants.",
    ],
    environment: ["C# / .NET", "WPF", "MVVM", "SQL", "GitHub"],
  },
  {
    id: "baron-stage",
    period: "Avr. — juin 2023",
    duration: "3 mois",
    role: "Développeur R&D",
    contract: "Stage",
    company: "Baron Groupe",
    summary:
      "Premier poste en équipe R&D, centré sur l’audit d’une application existante.",
    responsibilities: [
      "Audit de la première version de l’application d’analyse et de tri de rivets.",
      "Étude des bonnes pratiques de conception, d’organisation et de développement.",
    ],
    environment: ["C# / .NET", "WPF"],
  },
] satisfies readonly Experience[];
