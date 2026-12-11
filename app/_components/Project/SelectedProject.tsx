import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/app/types/Project-type";

export default function SelectedProject({ project }: { project: Project }) {
  const { title, status, description, stack, repository, diagram, context, decision, evidence, evidenceLinks, replay } = project;

  return (
    <article className="site-width detail-page" data-project={project.slug}>
      <Link className="text-link back-link" href="/projects"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
      <header className="detail-header">
        <p className="eyebrow">{status}</p>
        <h1>{title}</h1>
        <p className="page-intro">{description}</p>
        <div className="detail-actions">
          <a className="button button-primary" href={repository}>
            View source on GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <ul className="stack-list" aria-label="Technology stack">
            {stack.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </div>
      </header>
      <div className="case-body">
        <section aria-labelledby="case-context">
          <h2 id="case-context">Context</h2>
          <p>{context}</p>
        </section>
        <section aria-labelledby="case-decision">
          <h2 id="case-decision">Engineering decision</h2>
          <p>{decision}</p>
          <figure className="case-figure">
            <Image src={diagram.src} alt={diagram.alt} width={640} height={270} loading="eager" sizes="(min-width: 780px) 680px, calc(100vw - 48px)" />
            <figcaption>{diagram.caption}</figcaption>
          </figure>
        </section>
        <section aria-labelledby="case-evidence">
          <h2 id="case-evidence">Evidence and limits</h2>
          <p>{evidence}</p>
          {replay && (
            <div className="case-replay">
              <h3>Booking confirmation replay</h3>
              <p>Synthetic test with a local database.</p>
              <ol>
                {replay.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </div>
          )}
          {evidenceLinks.length > 0 && (
            <ul className="evidence-links" role="list" aria-label="Project evidence">
              {evidenceLinks.map(({ label, href }) => (
                <li key={href}>
                  <a className="text-link evidence-link" href={href}>
                    {label} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </article>
  );
}
