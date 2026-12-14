export const profileConfig = {
  name: "Loïc Lecointe",
  role: "Développeur full stack",

  availability: {
    status: "Disponible immédiatement",
    target: "CDI de développeur full stack",
    area: "Hauts-de-France ou télétravail",
  },

  headline: "Du site web animé au logiciel d’atelier.",

  introduction:
    "Trois ans en R&D industrielle, en alternance puis en CDI. J’ai mené seul plusieurs projets, de la conception au développement, en web (React, Next.js) comme en logiciel métier (C#, WPF). Je recherche un poste de développeur full stack, front-end, web ou logiciel.",

  githubUrl: "https://github.com/Loic-Lecointe",
  linkedinUrl: "https://www.linkedin.com/in/lo%C3%AFc-lecointe-0bba70250/",
  email: "loic.lecointe9@gmail.com",
  location: "Saint-Omer (62)",
  mobility: "Véhiculé, permis A2 et B",
  cvUrl: "/cv-loic-lecointe.pdf",

  facts: [
    { value: "3 ans", label: "en R&D industrielle" },
    { value: "Bac+3", label: "BUT Informatique, Lille" },
    { value: "Web + .NET", label: "Next.js, React, C# / WPF" },
  ],
} as const;
