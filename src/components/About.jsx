import { profile } from "../data/profile";
import Section from "./Section";
import Reveal from "./Reveal";
import "./About.css";
export default function About() {
  return (
    <Section number="01" title="About me" id="about">
      <div className="about-grid">
        <Reveal className="portrait">
          <img src={profile.photo} alt={profile.name} width="800" height="800" loading="lazy" />
        </Reveal>
        <Reveal delay={70}>
          <p>
            I’m Vignesh, an {profile.designation} based in {profile.location}. At {profile.company},
            I’m learning how teams use Sage X3 ERP to manage day-to-day operations.
          </p>
          <p>
            My projects often start with a manual task. For Dina Vasool, that meant replacing a
            paper ledger with an Android app. For FormGen PRO, it meant turning a conversation into
            a structured form.
          </p>
          <p>
            I work with Java, Spring Boot, Python, Flask and React. I’m particularly interested in
            where enterprise applications and intelligent automation meet.
          </p>
          <ul>
            {[
              "Sage X3 ERP",
              "Enterprise business applications",
              "Backend & full-stack development",
              "AI-integrated systems",
              "Data & document processing",
              "Automation tooling",
            ].map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
