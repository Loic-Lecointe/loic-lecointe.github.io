import type { Experience } from "@/types/experience";

// Oldest first: the three steps tell how one audit led to the next job.
export const professionalExperiences = [
  {
    id: "baron-stage",
    period: "Avril – juin 2023",
    contract: "Stage",
    company: "Baron Groupe",
    story:
      "J’audite la première version de l’application de suivi des rivets, encore sans architecture claire, et je participe à son développement en WPF.",
    achievements: [],
  },
  {
    id: "bflex-alternance",
    period: "Sept. 2023 – août 2024",
    contract: "Alternance",
    company: "BFlex Techno",
    story:
      "BFlex Techno est la filiale R&D de Baron Groupe. À la suite de mon audit, l’équipe revoit tout : conception, MVVM, organisation GitHub. Je participe à la refonte en WPF.",
    achievements: [
      "Gestion des comptes utilisateurs et des licences.",
      "Référent GitHub : règles, structure des dépôts, aide aux collègues.",
    ],
  },
  {
    id: "bflex-cdi",
    period: "Sept. 2024 – sept. 2026",
    contract: "CDI",
    company: "BFlex Techno",
    story:
      "Je poursuis les évolutions de l’application avec l’équipe, en parallèle des projets web.",
    achievements: [
      "Application d’avant‑vente modulaire en Next.js : seul développeur.",
      "Site vitrine de l’équipe en Next.js : seul développeur, design partagé avec un collègue.",
    ],
  },
] satisfies readonly Experience[];
