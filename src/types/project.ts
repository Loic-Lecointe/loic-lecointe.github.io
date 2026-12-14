export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  status: string;
  technologies: readonly string[];
  codeUrl?: string;
};
