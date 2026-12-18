import { ArrowDown, ArrowRight, Download, FileText, MapPin, Terminal } from "lucide-react";
import { profile, shortCompany } from "../data/profile";
import Socials from "./Socials";
import Landscape from "./Landscape";
import "./Hero.css";

const lines = [
  ["whoami", profile.name],
  ["role --current", profile.designation],
  ["company", shortCompany],
  ["focus", profile.specialization.join(" · ")],
  ["location", profile.location],
];

function Console() {
  return (
    <div className="terminal" aria-label="Developer profile" role="group">
      <div className="terminal-bar">
        <div aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span>
          <Terminal /> vignesh@portfolio: ~
        </span>
      </div>
      <div className="terminal-body">
        {lines.map(([command, output], i) => (
          <div
            className="entry"
            key={command}
            style={{ "--start": i * 0.68 + 0.22 + "s", "--chars": command.length }}
          >
            <div className="prompt">
              <span>$</span>
              <span className="command">{command}</span>
            </div>
            <div className="output">{output}</div>
          </div>
        ))}
        <div className="prompt ready">
          <span>$</span>
          <i />
        </div>
      </div>
    </div>
  );
}
export default function Hero() {
  return (
    <section id="home" tabIndex={-1} className="hero" aria-labelledby="name-heading">
      <Landscape />
      <div className="container hero-grid">
        <div className="intro">
          <p className="hello">Hello, I’m</p>
          <h1 id="name-heading">
            {profile.name}
            <span>.</span>
          </h1>
          <p className="role">{profile.designation}</p>
          <p className="employer">
            <span className="status" />
            {shortCompany}
          </p>
          <p className="summary">{profile.introduction}</p>
          <div className="actions">
            <a href="#projects" className="btn primary">
              View My Work <ArrowRight />
            </a>
            <div className="resume">
              <a className="btn" href={profile.resume} target="_blank" rel="noopener">
                <FileText /> View Resume
              </a>
              <a
                className="btn"
                href={profile.resume}
                download="Vignesh_MN_Resume.pdf"
                title="Download resume"
                aria-label="Download resume as PDF"
              >
                <Download />
              </a>
            </div>
          </div>
          <div className="hero-meta">
            <Socials />
            <span>
              <MapPin />
              {profile.location}
            </span>
          </div>
        </div>
        <Console />
      </div>
      <a href="#about" className="scroll">
        <ArrowDown /> Scroll to explore
      </a>
    </section>
  );
}
