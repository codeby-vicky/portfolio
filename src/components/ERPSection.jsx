import { Blocks, Workflow } from "lucide-react";
import { erpTopics, levels, caseStudies, articles } from "../data/erp";
import Section, { Tags } from "./Section";
import Reveal from "./Reveal";
import "./ERPSection.css";
export default function ERPSection() {
  return (
    <Section id="erp" number="04" title="Enterprise Systems & Sage X3 ERP">
      <Reveal className="erp-grid">
        <p>
          I’m exploring how Sage X3 connects business operations and data. I’m especially interested
          in how a request moves through approvals and where software can automate a manual step.
        </p>
        <div>
          {erpTopics.map(({ title, topics }, i) => {
            const Icon = i === 0 ? Blocks : Workflow;
            const visible = topics.filter((t) => Object.hasOwn(levels, t.status));
            return (
              visible.length > 0 && (
                <div className="topics" key={title}>
                  <h3>
                    <Icon />
                    {title}
                  </h3>
                  {visible.map((t) => (
                    <div key={t.name}>
                      {t.name}
                      <span>{levels[t.status]}</span>
                    </div>
                  ))}
                </div>
              )
            );
          })}
        </div>
      </Reveal>
      {caseStudies
        .filter((s) => s.published === true)
        .map((s) => (
          <details key={s.title}>
            <summary>{s.title}</summary>
            {Object.entries({
              Requirement: s.requirement,
              Problem: s.problem,
              Approach: s.approach,
              Implementation: s.implementation,
              Result: s.result,
              "Learning outcome": s.learning,
            }).map(([label, text]) => (
              <div key={label}>
                <h3>{label}</h3>
                <p>{text}</p>
              </div>
            ))}
            <Tags items={s.technologies} />
            {s.screenshot && <img loading="lazy" src={s.screenshot} alt={s.title} />}
          </details>
        ))}
      {articles
        .filter((a) => a.published === true)
        .map((a) => (
          <p key={a.href}>
            <a href={a.href}>{a.title} ↗</a>
          </p>
        ))}
    </Section>
  );
}
