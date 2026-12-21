import { useEffect, useRef, useState } from "react";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";
import "./Navbar.css";
const links = ["About", "Experience", "Projects", "ERP", "Contact"];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const toggle = useRef(null);
  function changeTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* Storage may be disabled. */
    }
  }
  useEffect(() => {
    const sections = [...document.querySelectorAll("main > section")];
    function update() {
      const last = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.findLast(
        (s) => s.getBoundingClientRect().top <= window.innerHeight * 0.32,
      );
      setActive(last ? "contact" : current?.id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    function close(e) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      } else if (e.type !== "keydown" && !e.target.closest("nav")) setOpen(false);
    }
    const events = ["keydown", "pointerdown", "focusin"];
    events.forEach((event) => document.addEventListener(event, close));
    return () => events.forEach((event) => document.removeEventListener(event, close));
  }, [open]);
  const label = "Switch to " + (theme === "dark" ? "light" : "dark") + " theme";
  return (
    <nav aria-label="Main" className="navbar">
      <div className="container nav-inner">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <img src="/mark.svg" alt="" width="36" height="34" />
          {profile.name}
        </a>
        <button
          className="menu icon"
          ref={toggle}
          aria-controls="links"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div id="links" className={open ? "links open" : "links"}>
          {links.map((link) => (
            <a
              href={"#" + link.toLowerCase()}
              key={link}
              aria-current={active === link.toLowerCase() ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
        <div className="nav-tools">
          <button className="icon" aria-label={label} title={label} onClick={changeTheme}>
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
          <a className="btn" href={profile.resume} target="_blank" rel="noopener">
            Resume <ArrowUpRight />
          </a>
        </div>
      </div>
    </nav>
  );
}
