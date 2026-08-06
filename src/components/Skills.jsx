import Reveal from "./Reveal";
import { skillCategories, tools } from "../data/skills";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <p className="eyebrow">cat skills.json</p>
            <h2 className="section-title">
              Technical <span className="accent">skills</span>
            </h2>
          </div>
        </Reveal>

        <div className="skills__grid">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.title} delay={(i % 3) * 80} className="skill-card panel">
              <div className="skill-card__header">
                <div className={`skill-card__icon skill-card__icon--${cat.accent}`}>
                  <i className={cat.icon}></i>
                </div>
                <h3>{cat.title}</h3>
              </div>
              <div className="skill-card__bars">
                {cat.skills.map((s) => (
                  <div className="skill-bar" key={s.name}>
                    <div className="skill-bar__info">
                      <span>{s.name}</span>
                      <span className="skill-bar__pct">{s.level}%</span>
                    </div>
                    <div className="skill-bar__track">
                      <div
                        className={`skill-bar__fill skill-bar__fill--${cat.accent}`}
                        style={{ width: `${s.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="skills__tools panel">
          <h3>Tools</h3>
          <div className="skills__tools-chips">
            {tools.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
