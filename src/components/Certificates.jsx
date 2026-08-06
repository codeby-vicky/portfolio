import { useState } from "react";
import Reveal from "./Reveal";
import CertificateModal from "./CertificateModal";
import { certificates } from "../data/certificates";
import "./Certificates.css";

export default function Certificates() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="certificates" className="section certificates">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <p className="eyebrow">cat certifications.log</p>
            <h2 className="section-title">
              Certifications <span className="accent">& learning</span>
            </h2>
            <p className="section-sub">
              Credentials earned alongside coursework and project work. Click any
              card to see the certificate and what it covered in detail.
            </p>
          </div>
        </Reveal>

        <div className="certs__grid">
          {certificates.map((c, i) => (
            <Reveal key={c.id} delay={i * 60} className="cert-card panel">
              <button
                type="button"
                className="cert-card__button"
                onClick={() => setSelected(c)}
                aria-haspopup="dialog"
              >
                <div className="cert-card__top">
                  <div className={`cert-card__icon cert-card__icon--${c.accent}`}>
                    <i className={c.icon}></i>
                  </div>
                  <span className="cert-card__date">{c.date}</span>
                </div>
                <h3>{c.name}</h3>
                <p className="cert-card__issuer">{c.issuer}</p>
                <p className="cert-card__brief">{c.brief}</p>
                <span className="cert-card__cta">
                  View certificate <i className="fa-solid fa-arrow-right"></i>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && (
        <CertificateModal cert={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
