import { ArrowUpRight, Award, GraduationCap, Mail } from "lucide-react";

import Experiences from "./_components/Experiences/Experiences";
import Hero from "./_components/PersonalInformation/Hero";
import ProjectsOverview from "./_components/Project/ProjectsOverview";
import TechStacks from "./_components/TechStack/TechStacks";
import HomeMotion from "./_components/UI/HomeMotion";
import { site } from "./data/site";

const certifications = [
  "AWS Certified Developer – Associate",
  "AWS Certified Solutions Architect – Associate",
  "AWS Certified AI Practitioner",
  "AWS Certified Cloud Practitioner",
];

const professionalHighlights = [
  { value: "4+", label: "Years in engineering" },
  { value: "100k", label: "Clients impacted" },
  { value: "-93%", label: "Recovery time reduction" },
  { value: certifications.length, label: "AWS certifications" },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="home-sections">
        <section className="site-width about-section" id="about" aria-labelledby="about-title">
          <div className="about-copy" data-reveal>
            <h2 id="about-title" className="section-heading">
              A bit about me
            </h2>
            <p>
              I’ve always been curious about how things work, from the games I played growing up to the software and
              systems I use today.
            </p>
            <p>
              I started in frontend development and helped teach its fundamentals at Etec. Working with production
              applications expanded my interests into cloud infrastructure, distributed systems, and software
              reliability.
            </p>
            <p>
              Today, I bring that experience into software engineering and AI engineering. I enjoy understanding complex
              problems, designing practical solutions, and building systems that are easier to maintain, operate, and
              evolve.
            </p>
          </div>
          <div className="about-aside">
            <p className="about-lead" data-reveal>
              Building something that works is only the beginning. I care about what happens next.
            </p>
            <ul className="about-highlights" aria-label="Professional highlights" role="list" data-reveal-group>
              {professionalHighlights.map(({ value, label }) => (
                <li key={label} data-reveal>
                  <span className="about-highlight-value">{value}</span>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Experiences />
        <TechStacks />
        <ProjectsOverview />
        <section className="site-width education-section" id="education" aria-labelledby="education-title">
          <h2 id="education-title" className="section-heading">
            Education &amp; certifications
          </h2>
          <div className="education-grid" data-reveal-group>
            <div className="education-institution" data-reveal>
              <h3>
                <GraduationCap size={19} aria-hidden="true" /> FIAP
              </h3>
              <ul role="list">
                <li>
                  Bachelor’s degree in Information Systems <span className="education-date">2022–2025</span>
                </li>
                <li>
                  Postgraduate program in AI for Developers{" "}
                  <span className="credential-status">In progress since March 2026</span>
                </li>
              </ul>
            </div>
            <div className="education-certifications" data-reveal>
              <h3>
                <Award size={19} aria-hidden="true" /> AWS certifications
              </h3>
              <ul role="list">
                {certifications.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="site-width contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-panel">
            <div>
              <h2 id="contact-title">Get in touch</h2>
              <p>Working on a software, AI, or reliability challenge? Tell me what you’re building.</p>
            </div>
            <a className="button button-primary" href={`mailto:${site.email}`}>
              <Mail size={17} aria-hidden="true" /> Email <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
      <HomeMotion />
    </>
  );
}
