import { Activity, ArrowDown, Braces, Download, Github, Linkedin, Workflow } from "lucide-react";

import { site } from "@/app/data/site";

const disciplines = [
  { title: "Software Engineering", focus: "Applications & APIs", Icon: Braces },
  { title: "AI Engineering", focus: "Assistants & automation", Icon: Workflow },
  { title: "Site Reliability Engineering", focus: "Production & recovery", Icon: Activity },
];

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="site-width hero-inner">
        <div className="hero-copy">
          <p className="hero-name">{site.name}</p>
          <p className="eyebrow"><span className="status-dot" aria-hidden="true" /> {site.role} · São Paulo, Brazil</p>
          <h1 id="hero-title">{site.tagline}</h1>
          <p className="hero-description">{site.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experience">
              View experience <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href={site.resume} download>
              Download résumé <Download size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-profiles">
            <a className="text-link" href={site.github}><Github size={16} aria-hidden="true" /> GitHub</a>
            <a className="text-link" href={site.linkedin}><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
          </div>
        </div>
        <div className="hero-map">
          <svg className="map-wiring" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M19 51H50V28H81M50 51V74H81" vectorEffect="non-scaling-stroke" />
          </svg>
          <ul className="hero-disciplines" role="list" aria-label="Engineering disciplines">
            {disciplines.map(({ title, focus, Icon }) => (
              <li key={title}>
                <Icon className="discipline-icon" size={19} aria-hidden="true" />
                <strong>{title}</strong>
                <small>{focus}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
