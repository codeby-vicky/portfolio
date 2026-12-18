import { skillCategories } from "../data/skills";
import Section, { Tags } from "./Section";
import Reveal from "./Reveal";
import "./Skills.css";
export default function Skills() {
  return (
    <Section number="05" title="Technical skills" id="skills">
      <div className="skills-grid">
        {skillCategories.map(({ title, icon: Icon, skills, learning }) => (
          <Reveal key={title}>
            <h3>
              <Icon />
              {title}
              {learning && <small>Learning</small>}
            </h3>
            <Tags items={skills} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
