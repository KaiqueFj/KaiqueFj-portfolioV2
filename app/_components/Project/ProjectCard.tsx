import { Activity, ArrowRight, FolderCode, MessagesSquare, Workflow } from "lucide-react";
import Link from "next/link";

import type { Project } from "@/app/types/Project-type";

const featuredIcons = {
  atendeflow: Workflow,
  "medguard-ai": Activity,
  "super-chat": MessagesSquare,
};

export default function ProjectCard({ project }: { project: Project }) {
  const { title, slug, status, description, stack } = project;
  const Icon = featuredIcons[slug as keyof typeof featuredIcons] ?? FolderCode;

  return (
    <article className="project-card" data-project={slug}>
      <div className="card-meta">
        <span className="project-icon"><Icon size={22} aria-hidden="true" /></span>
        <p>{status}</p>
      </div>
      <h3>{title}</h3>
      <p className="project-description">{description}</p>
      <ul className="stack-list" aria-label={`${title} technology stack`}>
        {stack.map((technology) => <li key={technology}>{technology}</li>)}
      </ul>
      <Link className="text-link case-link" href={`/projects/${slug}`}>
        Read case study<span className="sr-only">{` for ${title}`}</span>
        <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}
