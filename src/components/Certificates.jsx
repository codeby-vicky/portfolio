import { useState } from "react";
import { Award, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import Section from "./Section";
import CertificateModal from "./CertificateModal";
import { certificates } from "../data/certificates";
import "./Certificates.css";
export default function Certificates() {
  const [selected, setSelected] = useState(null);
  return (
    <Section number="08" title="Certifications" id="certificates">
      <div className="certs">
        {certificates.map((c, i) => (
          <Reveal key={c.id} delay={(i % 3) * 50}>
            <button
              className="certificate panel"
              onClick={() => setSelected(c)}
              aria-haspopup="dialog"
            >
              <span className="mono">
                <Award />
                {c.date}
                <ArrowUpRight />
              </span>
              <strong>{c.name}</strong>
              <span>{c.issuer}</span>
              <span>{c.brief}</span>
            </button>
          </Reveal>
        ))}
      </div>
      {selected && <CertificateModal cert={selected} onClose={() => setSelected(null)} />}
    </Section>
  );
}
