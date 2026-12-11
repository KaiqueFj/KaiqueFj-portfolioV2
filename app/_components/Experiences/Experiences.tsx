import { experiences } from "@/app/data/experienceData";

export default function Experiences() {
  return (
    <section className="experience-section" id="experience" aria-labelledby="experience-title">
      <div className="site-width">
        <h2 id="experience-title" className="section-heading">Professional experience</h2>
        <ol className="experience-timeline" role="list">
          {experiences.map(({ engagement, role, period, highlights }) => (
            <li className="experience-entry" key={engagement}>
              <div className="experience-role" data-reveal>
                <div>
                  <p className="engagement">{engagement}</p>
                  <h3>{role}</h3>
                </div>
                <p className="experience-period">{period}</p>
              </div>
              <ul className="experience-points" role="list" data-reveal-group>
                {highlights.map(({ label, detail }) => (
                  <li key={label} data-reveal>
                    <strong>{label}</strong>
                    <p>{detail}</p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
