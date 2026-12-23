export interface ExperienceCardProps {
  title: string;
  company: string;
  period: string;
  bullets: string[];
  link?: string;
}

export type ProjectCardProps = {
  title: string;
  role: string;
  period: string;
  description: string;
  impact?: string;
  link?: string;
  technologies: string[];
};

export type SectionProps = {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
};

export type SkillCategory =
  | "Languages"
  | "Backend"
  | "Data & AI"
  | "Scientific"
  | "Tools"
  | "Practices";

export interface Skill {
  name: string;
  category: SkillCategory;
}

export type ProductCardProps = {
  name: string;
  company?: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  status: string;
  metrics: { value: string; label: string }[];
  technologies: string[];
  link?: string;
  linkLabel?: string;
};
