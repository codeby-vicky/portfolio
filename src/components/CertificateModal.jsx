import Dialog from "./Dialog";
import { Tags } from "./Section";
import "./CertificateModal.css";
export default function CertificateModal({ cert, onClose }) {
  return (
    <Dialog onClose={onClose}>
      <span className="mono">{cert.date}</span>
      <h2 id="dialog-title">{cert.name}</h2>
      <p>
        {cert.issuer}
        {cert.issuerNote && " · " + cert.issuerNote}
      </p>
      <a
        className="preview"
        href={cert.image}
        target="_blank"
        rel="noopener"
        aria-label="Open full-size certificate"
      >
        <img src={cert.image} alt={cert.name + " certificate"} />
      </a>
      <p>{cert.overview}</p>
      <h3>Skills acquired</h3>
      <Tags items={cert.skills} />
      <h3>Key learning outcomes</h3>
      <ul className="outcomes">
        {cert.outcomes.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>
      <h3>Technologies covered</h3>
      <Tags items={cert.technologies} />
    </Dialog>
  );
}
