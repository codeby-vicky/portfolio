import { useEffect } from "react";
import "./CertificateModal.css";

export default function CertificateModal({ cert, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="cert-modal__backdrop"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="cert-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="cert-modal__close" onClick={onClose} aria-label="Close">
          <i className="fa-solid fa-xmark"></i>
        </button>

        <div className="cert-modal__body">
          <div className="cert-modal__image-col">
            <img src={cert.image} alt={`${cert.name} certificate`} />
          </div>

          <div className="cert-modal__content-col">
            <span className="cert-modal__date">{cert.date}</span>
            <h2 id="cert-modal-title">{cert.name}</h2>
            <p className="cert-modal__issuer">
              {cert.issuer}
              {cert.issuerNote && (
                <span className="cert-modal__issuer-note"> · {cert.issuerNote}</span>
              )}
            </p>

            <p className="cert-modal__overview">{cert.overview}</p>

            <div className="cert-modal__section">
              <h4>Skills Acquired</h4>
              <div className="cert-modal__chip-row">
                {cert.skills.map((s) => (
                  <span className="tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="cert-modal__section">
              <h4>Key Learning Outcomes</h4>
              <ul className="cert-modal__list">
                {cert.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>

            <div className="cert-modal__section">
              <h4>Technologies Covered</h4>
              <div className="cert-modal__chip-row">
                {cert.technologies.map((t) => (
                  <span className="tag tag--teal" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
