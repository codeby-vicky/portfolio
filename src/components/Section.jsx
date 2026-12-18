import Reveal from "./Reveal";
export default function Section({ id, title, number, children }) {
  return (
    <section id={id} className="section" aria-labelledby={id + "-title"}>
      <div className="container">
        <Reveal>
          <h2 id={id + "-title"} className="section-title">
            <span aria-hidden="true">{number}.</span>
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
export function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
