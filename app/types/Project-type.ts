type ProjectDiagram = {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  status: string;
  stack: readonly string[];
  repository: string;
  context: string;
  decision: string;
  evidence: string;
  replay?: readonly string[];
  evidenceLinks: readonly { label: string; href: string }[];
  diagram: ProjectDiagram;
};
