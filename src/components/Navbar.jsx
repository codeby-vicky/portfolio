import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";

const links = ["experience", "projects", "skills", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("home");

  useEffect(() => {
    function trackSection() {
      const active = links
        .map((id) => document.getElementById(id))
        .filter(Boolean)
        .filter((el) => el.getBoundingClientRect().top < window.innerHeight * 0.38)
        .pop();

      setCurrent(active?.id || "home");
    }

    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });

    return () => window.removeEventListener("scroll", trackSection);
  }, []);

  return (
    <nav className="navbar navbar--scrolled" aria-label="Main navigation">
      <div className="container navbar__inner">
        <a href="#home" className="navbar__logo" onClick={() => setOpen(false)}>
          <span className="navbar__logo-name">vignesh</span>
          <span className="navbar__logo-ext">.portfolio</span>
        </a>

        <button
          type="button"
          className={"navbar__hamburger" + (open ? " is-open" : "")}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="main-links"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul
          id="main-links"
          className={"navbar__links" + (open ? " is-open" : "")}
        >
          {links.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={current === id ? "is-active" : ""}
                onClick={() => setOpen(false)}
              >
                {id[0].toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        <ThemeToggle />

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline navbar__cta"
        >
          Résumé ↗
        </a>
      </div>
    </nav>
  );
}