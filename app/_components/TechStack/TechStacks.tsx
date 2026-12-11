import {
  Activity, BellRing, Bot, Boxes, Braces, Cloud, CodeXml, Database,
  GitBranch, Radar, Route, Workflow,
} from "lucide-react";

const domains = [
  {
    id: "software",
    title: "Software Engineering",
    detail: "Build web applications, APIs, and the data models behind them.",
    groups: [
      { label: "Applications", tools: "Python / FastAPI · Node.js · TypeScript · React / Next.js", Icon: CodeXml },
      { label: "Persistence", tools: "PostgreSQL · MongoDB", Icon: Database },
    ],
    Icon: Braces,
  },
  {
    id: "ai",
    title: "AI Engineering",
    detail: "Use models to interpret requests and help people make decisions inside a workflow.",
    groups: [
      { label: "Models", tools: "Amazon Bedrock · Large language models", Icon: Bot },
      { label: "Patterns", tools: "Retrieval-augmented generation · Workflow automation", Icon: Route },
    ],
    Icon: Workflow,
  },
  {
    id: "infrastructure",
    title: "Cloud & Infrastructure",
    detail: "Make infrastructure and application deployments repeatable.",
    groups: [
      { label: "Runtime", tools: "AWS · Kubernetes · Docker · Linux", Icon: Boxes },
      { label: "Delivery", tools: "Terraform · CI/CD · Git", Icon: GitBranch },
    ],
    Icon: Cloud,
  },
  {
    id: "reliability",
    title: "Reliability Engineering",
    detail: "Investigate production failures and make recovery easier for the next responder.",
    groups: [
      { label: "Visibility", tools: "Datadog · Production monitoring", Icon: Radar },
      { label: "Response", tools: "Incident triage · Automated recovery · Jira", Icon: BellRing },
    ],
    Icon: Activity,
  },
];

export default function TechStacks() {
  return (
    <section className="site-width expertise-section" id="stack" aria-labelledby="stack-title">
      <h2 id="stack-title" className="section-heading">Technical expertise</h2>
      <ul className="expertise-grid" role="list" data-reveal-group>
        {domains.map(({ id, title, detail, groups, Icon }) => (
          <li className="expertise-domain" id={id} key={id} data-reveal>
            <span className="domain-icon"><Icon size={22} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{detail}</p>
            <dl className="domain-tools">
              {groups.map(({ label, tools, Icon: GroupIcon }) => (
                <div key={label}>
                  <dt><GroupIcon size={14} aria-hidden="true" /> {label}</dt>
                  <dd>{tools}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}
