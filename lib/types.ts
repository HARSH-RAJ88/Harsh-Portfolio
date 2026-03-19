export type NavItem = {
  id: string;
  label: string;
};

export type Experience = {
  company: string;
  role: string;
  duration: string;
  location: string;
  summary: string;
  impact: string[];
  technologies: string[];
};

export type Project = {
  name: string;
  tag: string;
  description: string;
  outcomes: string[];
  tech: string[];
  github?: string;
  demo?: string;
  demoLabel?: string;
  period?: string;
  flow?: string[];
  metrics?: Array<{ label: string; value: string }>;
  codeSnippet?: string;
};

export type BuildStep = {
  title: string;
  description: string;
  output: string;
};

export type SkillCategory = {
  name: string;
  items: string[];
};

export type Achievement = {
  title: string;
  detail: string;
};

export type ContactItem = {
  label: string;
  value: string;
  href: string;
};

