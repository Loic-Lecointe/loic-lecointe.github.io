import {
  presalesProject,
  rimcolonyProject,
  rivetsProject,
} from "@/data/projects";

export const strengths = [
  {
    title: "Porter seul un projet web",
    text: "Interface, base PostgreSQL, connexion à l’Active Directory et données reçues par WebSocket, en Next.js.",
    project: presalesProject,
  },
  {
    title: "Reprendre et améliorer un logiciel existant",
    text: "Audit, refonte puis évolutions d’une application C# livrée à un client.",
    project: rivetsProject,
  },
  {
    title: "Mener une idée jusqu’au prototype",
    text: "Comptes, base de données et suggestions automatiques, sur mon temps libre.",
    project: rimcolonyProject,
  },
] as const;

export const skillGroups = [
  {
    title: "Front‑end",
    fluent: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML / CSS",
      "Tailwind CSS",
    ],
    practiced: ["Three.js", "GSAP"],
    proof: "Application d’avant‑vente, site vitrine, RimColony et ce portfolio",
  },
  {
    title: "Back‑end et logiciel",
    fluent: ["C#", ".NET", "WPF", "XAML", "MVVM"],
    practiced: ["Node.js", "Java", "Spring", "Python"],
    proof: "Suivi qualité de rivets, avec ses comptes utilisateurs et licences",
  },
  {
    title: "Bases de données",
    fluent: ["SQL"],
    practiced: ["PostgreSQL", "MySQL", "MongoDB"],
    proof: "Application d’avant‑vente et RimColony",
  },
  {
    title: "Outils et méthodes",
    fluent: ["Git", "GitHub", "GitLab", "Agile / Scrum"],
    practiced: ["Docker", "Jira", "Notion"],
    proof: "Référent GitHub de l’équipe : règles, dépôts, aide aux collègues",
  },
] as const;
