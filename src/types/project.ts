export type Project = {
  slug: string;
  title: string;
  context: "Professionnel" | "Personnel" | "Universitaire";
  category: string;
  summary: string;
  challenge?: string;
  role?: string;
  technologies: readonly string[];
};
