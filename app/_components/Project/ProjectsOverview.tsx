import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { featuredProjects } from "@/app/data/projectsData";

const summaries: Record<string, string> = {
  atendeflow: "A scheduling assistant that gives the model responsibility for interpreting requests. A shared booking engine rechecks availability, requires confirmation, and prevents duplicate bookings on retries.",
  "medguard-ai": "A FastAPI pipeline turns synthetic vital signs, video motion, and audio transcripts into PostgreSQL events that a Streamlit dashboard can review.",
  "super-chat": "The Node.js server saves direct messages to MongoDB before broadcasting them over Socket.IO, so returning clients can load the same history.",
};

export default function ProjectsOverview() {
  return (
    <section className="site-width selected-section" id="selected-work" aria-labelledby="selected-work-title">
      <div className="section-bar">
        <h2 id="selected-work-title" className="section-heading">Selected work</h2>
        <Link className="text-link" href="/projects">All projects <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <ul className="selected-list" role="list" data-reveal-group>
        {featuredProjects.map((project) => (
          <li className="selected-project" key={project.slug} data-project={project.slug} data-reveal>
            <div className="selected-copy">
              <p className="selected-status">{project.status}</p>
              <h3>{project.title}</h3>
              <p className="selected-description">{summaries[project.slug] ?? project.description}</p>
              <div className="selected-actions">
                <Link className="text-link" href={`/projects/${project.slug}`}>
                  Case study<span className="sr-only"> for {project.title}</span> <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <a className="text-link" href={project.repository}>
                  GitHub<span className="sr-only"> for {project.title}</span> <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
            {project.slug === "atendeflow" && (
              <figure className="selected-figure">
                <Image src={project.diagram.src} alt={project.diagram.alt} width={640} height={270} loading="eager" />
                <figcaption>One booking engine for the browser and WhatsApp test integration.</figcaption>
              </figure>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
