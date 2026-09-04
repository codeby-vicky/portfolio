import { useEffect, useRef, useState } from "react";
import { gmailComposeUrl } from "../utils/email";
import "./Hero.css";

const LINES = [
  { prompt: "whoami", output: "Vignesh M N — Full Stack Developer & AI Engineer" },
  { prompt: "cat focus.txt", output: "Java · Spring Boot · Python · REST APIs · Generative AI" },
  { prompt: "status --current", output: "B.Tech IT Graduate, 2026 · Chennai, India" },
];

export default function Hero() {
  const [rendered, setRendered] = useState([]);
  const [showCursor, setShowCursor] = useState(true);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    let lineIndex = 0;
    let charIndex = 0;
    let mode = "prompt"; // "prompt" -> typing the "$ command", then "output" reveal
    const draft = [];

    const tick = () => {
      if (lineIndex >= LINES.length) return;
      const current = LINES[lineIndex];

      if (mode === "prompt") {
        charIndex++;
        const partial = current.prompt.slice(0, charIndex);
        const next = [...draft, { prompt: partial, output: null }];
        setRendered(next);
        if (charIndex >= current.prompt.length) {
          mode = "pause";
          setTimeout(tick, 260);
        } else {
          setTimeout(tick, 34);
        }
        return;
      }

      if (mode === "pause") {
        draft.push({ prompt: current.prompt, output: current.output });
        setRendered([...draft]);
        mode = "next";
        setTimeout(tick, 380);
        return;
      }

      if (mode === "next") {
        lineIndex++;
        charIndex = 0;
        mode = "prompt";
        if (lineIndex < LINES.length) setTimeout(tick, 200);
        return;
      }
    };

    tick();

    const blink = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(blink);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__left">
          <p className="hero__kicker">// available for full-time roles, 2026</p>
          <h1 className="hero__title">
            Building software
            <br />
            that thinks<span className="hero__title-dot">.</span>
          </h1>
          <p className="hero__summary">
            B.Tech Information Technology graduate specializing in backend
            engineering, AI-driven applications, and full-stack development —
            currently expanding into React for end-to-end product work.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              <i className="fa-solid fa-terminal"></i> view_projects()
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener" className="btn btn-outline">
              <i className="fa-solid fa-file-lines"></i> View Resume
            </a>
            <a
              href="/resume.pdf"
              download="Vignesh_MN_Resume.pdf"
              className="btn btn-outline hero__resume-download"
              aria-label="Download resume as PDF"
              title="Download resume as PDF"
            >
              <i className="fa-solid fa-download"></i>
            </a>
            <a href="#contact" className="btn btn-outline">
              <i className="fa-solid fa-envelope"></i> contact_me()
            </a>
          </div>

          <div className="hero__socials">
            <a href="https://github.com/codeby-vicky" target="_blank" rel="noopener" aria-label="GitHub">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/vignesh-m-n-2k4" target="_blank" rel="noopener" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a href={gmailComposeUrl()} target="_blank" rel="noopener" aria-label="Email">
              <i className="fa-solid fa-envelope"></i>
            </a>
          </div>
        </div>

        <div className="hero__right">
          <div className="terminal">
            <div className="terminal__bar">
              <span className="terminal__dot terminal__dot--red"></span>
              <span className="terminal__dot terminal__dot--yellow"></span>
              <span className="terminal__dot terminal__dot--green"></span>
              <span className="terminal__bar-title">vignesh@portfolio: ~</span>
            </div>
            <div className="terminal__body">
              {rendered.map((line, i) => (
                <div className="terminal__line" key={i}>
                  <div className="terminal__row">
                    <span className="terminal__prompt-mark">$</span>
                    <span className="terminal__prompt">{line.prompt}</span>
                    {i === rendered.length - 1 && line.output === null && (
                      <span className={`terminal__cursor ${showCursor ? "is-on" : ""}`}>▌</span>
                    )}
                  </div>
                  {line.output && <div className="terminal__output">{line.output}</div>}
                </div>
              ))}
              {rendered.length === LINES.length &&
                rendered[rendered.length - 1]?.output && (
                  <div className="terminal__row">
                    <span className="terminal__prompt-mark">$</span>
                    <span className={`terminal__cursor ${showCursor ? "is-on" : ""}`}>▌</span>
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
