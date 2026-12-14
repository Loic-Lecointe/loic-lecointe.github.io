import type { SkillGroup } from "@/types/skill-group";

export const skillGroups = [
  {
    id: "web",
    title: "Web et front-end",
    summary: "Interfaces responsive, accessibles, construites en composants.",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML / CSS",
      "Tailwind CSS",
    ],
  },
  {
    id: "motion",
    title: "Animation, 3D et jeu",
    summary: "Scènes WebGL, animations au scroll et jeu vidéo en 2D.",
    technologies: ["Three.js", "GSAP", "Godot"],
  },
  {
    id: "backend",
    title: "Back-end",
    summary: "Logique métier et accès aux données.",
    technologies: ["C# / .NET", "Java", "Spring", "Python"],
  },
  {
    id: "desktop",
    title: "Logiciel métier",
    summary:
      "Applications desktop et interfaces opérateur en contexte industriel.",
    technologies: ["C#", "WPF", "XAML", "MVVM", "Siemens WinCC Unified"],
  },
  {
    id: "data",
    title: "Bases de données",
    summary: "Modélisation relationnelle et documentaire.",
    technologies: ["SQL", "PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    id: "tooling",
    title: "Outils et méthode",
    summary: "Versionnement, conteneurs et travail en équipe Agile.",
    technologies: [
      "Git",
      "GitHub",
      "GitLab",
      "Docker",
      "Agile / Scrum",
      "Jira",
      "Notion",
    ],
  },
] satisfies readonly SkillGroup[];
