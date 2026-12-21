import Reveal from "./Reveal";
import Section from "./Section";
import "./Education.css";
const TIMELINE = [
  {
    degree: "B.Tech — Information Technology",
    institution: "SRM Valliammai Engineering College",
    period: "2022 – 2026",
    score: "CGPA: 9.02 / 10",
  },
  {
    degree: "HSC — Higher Secondary",
    institution: "Annai Vailankanni Matric Hr Sec School",
    period: "2021 – 2022",
    score: "90.8%",
  },
  {
    degree: "SSLC",
    institution: "Annai Vailankanni Matric Hr Sec School",
    period: "2019 – 2020",
    score: "78.8%",
  },
];

export default function Education() {
  return (
    <Section number="07" title="Education" id="education">
      {TIMELINE.map((e) => (
        <Reveal as="article" key={e.degree} className="edu-item">
          <span className="mono">{e.period}</span>
          <div>
            <h3>{e.degree}</h3>
            <p>{e.institution}</p>
          </div>
          <strong>{e.score}</strong>
        </Reveal>
      ))}
    </Section>
  );
}
