import Reveal from "./Reveal";
import "./Education.css";

const TIMELINE = [
  {
    icon: "fa-solid fa-graduation-cap",
    degree: "B.Tech — Information Technology",
    institution: "SRM Valliammai Engineering College",
    period: "2022 – 2026",
    score: "CGPA: 9.02 / 10",
  },
  {
    icon: "fa-solid fa-book-open",
    degree: "HSC — Higher Secondary",
    institution: "Annai Vailankanni Matric Hr Sec School",
    period: "2021 – 2022",
    score: "90.8%",
  },
  {
    icon: "fa-solid fa-pencil",
    degree: "SSLC",
    institution: "Annai Vailankanni Matric Hr Sec School",
    period: "2019 – 2020",
    score: "78.8%",
  },
];

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <p className="eyebrow">ls -la education/</p>
            <h2 className="section-title">
              My <span className="accent">education</span>
            </h2>
          </div>
        </Reveal>

        <div className="edu-timeline">
          <div className="edu-timeline__line"></div>
          {TIMELINE.map((e, i) => (
            <Reveal key={e.degree} delay={i * 100} className="edu-item">
              <div className="edu-item__dot"></div>
              <div className="edu-card panel">
                <div className="edu-card__header">
                  <div className="edu-card__icon">
                    <i className={e.icon}></i>
                  </div>
                  <div>
                    <h3>{e.degree}</h3>
                    <div className="edu-card__institution">
                      <i className="fa-solid fa-school"></i> {e.institution}
                    </div>
                  </div>
                </div>
                <div className="edu-card__details">
                  <span>
                    <i className="fa-regular fa-calendar"></i> {e.period}
                  </span>
                  <span className="edu-card__score">
                    <i className="fa-solid fa-star"></i> {e.score}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
