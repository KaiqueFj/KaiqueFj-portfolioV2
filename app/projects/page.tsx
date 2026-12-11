import { ArrowRight } from "lucide-react";
import Link from "next/link";

import ProjectCard from "@/app/_components/Project/ProjectCard";
import { archivedProjects, featuredProjects } from "@/app/data/projectsData";
import { pageMetadata } from "@/app/data/site";

const description = "Case studies in booking automation, multimodal monitoring, and real-time messaging.";

export const metadata = pageMetadata("Projects", description, "/projects");

export default function ProjectsPage() {
  return (
    <div className="site-width index-page">
      <h1>Projects</h1>
      <p className="page-intro">{description}</p>
      <div className="project-grid">
        {featuredProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
      <section className="archive" aria-labelledby="archive-title">
        <h2 id="archive-title" className="section-heading">Earlier projects</h2>
        <ul className="archive-list">
          {archivedProjects.map(({ slug, title, description }) => (
            <li key={slug}>
              <Link href={`/projects/${slug}`} className="text-link">
                {title} <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
