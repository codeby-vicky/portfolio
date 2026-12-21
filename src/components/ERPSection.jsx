import { exercises, profile } from "../data/profile";
import Reveal from "./Reveal";

export default function ERPSection() {
  return (
    <section id="erp" className="section">
      <div className="container">
        <Reveal className="v2-erp panel">
          <p className="eyebrow">
            Enterprise software / Current focus
          </p>

          <h2 className="section-title">
            {profile.focus}
          </h2>

          <p className="section-sub">
            I’m studying how enterprise software supports
            everyday business decisions. Take purchasing as
            an example. A buyer needs to see what was
            requested, who approved it and whether an order
            was placed.
          </p>

          <a className="accent" href="#contact">
            Discuss enterprise software ↗
          </a>
        </Reveal>

        {exercises.map((item) => (
          <details className="v2-case panel" key={item.title}>
            <summary>
              {item.title} · Training exercise
            </summary>

            <p>{item.problem}</p>

            <p>{item.work}</p>

            <p>{item.result}</p>
          </details>
        ))}
      </div>
    </section>
  );
}