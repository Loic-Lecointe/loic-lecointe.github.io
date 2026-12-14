import type { Experience } from "@/types/experience";

export const professionalExperiences = [
  {
    id: "bflex-cdi",
    period: "Août 2024 – sept. 2026",
    contract: "CDI",
    title: "Développeur R&D, BFlex-Techno",
    achievements: [
      "Application d’avant-vente modulaire en Next.js : seul développeur.",
      "Site vitrine de l’équipe en Next.js : seul développeur, design partagé avec un collègue.",
      "Refonte et évolutions de l’application de suivi des rivets, en équipe.",
    ],
  },
  {
    id: "bflex-alternance",
    period: "Sept. 2023 – août 2024",
    contract: "Alternance",
    title: "Développeur R&D, BFlex-Techno",
    achievements: [
      "Refonte complète de l’application de suivi des rivets en WPF et MVVM, en équipe.",
      "Gestion des comptes utilisateurs et des licences.",
      "Référent GitHub : règles, structure des dépôts, aide aux collègues.",
    ],
  },
  {
    id: "baron-stage",
    period: "Avril – juin 2023",
    contract: "Stage",
    title: "Développeur R&D, Baron Groupe",
    achievements: [
      "Audit de la première version de l’application de suivi des rivets.",
    ],
  },
] satisfies readonly Experience[];

export const auditStory = [
  {
    period: "2023, stage",
    text: "J’audite la première version de l’application de suivi des rivets, encore sans architecture claire.",
  },
  {
    period: "2023 – 2024, alternance",
    text: "À la suite de cet audit, l’équipe revoit tout : conception, MVVM, organisation GitHub. Je participe à la refonte.",
  },
  {
    period: "2024 – 2026, CDI",
    text: "Je poursuis ses évolutions avec l’équipe, en parallèle des projets web.",
  },
] as const;
