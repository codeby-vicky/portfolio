import { profile } from "../data/profile";
import { gmailComposeUrl } from "../utils/email";
import FlowLines from "./FlowLines";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <FlowLines />

      <div className="container hero__grid">
        <div className="hero__left">
          <p className="hero__kicker">
            <span className="v2-status" />
            {profile.location}
          </p>

          <h1 className="hero__title">
            {profile.name}
            <span className="hero__title-dot">.</span>
          </h1>

          <p className="v2-role">{profile.role}</p>

          <p className="v2-company">{profile.company}</p>

          <p className="hero__summary">{profile.summary}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              View work <i className="fa-solid fa-arrow-up-right-from-square" />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener"
              className="btn btn-outline"
            >
              <i className="fa-solid fa-file-lines" />
              View résumé
            </a>
          </div>

          <div className="hero__socials profile-socials">
            <a href={profile.github} target="_blank" rel="noopener">
              <i className="fa-brands fa-github" />
              GitHub
            </a>

            <a href={profile.linkedin} target="_blank" rel="noopener">
              <i className="fa-brands fa-linkedin" />
              LinkedIn
            </a>

            <a href={gmailComposeUrl()} target="_blank" rel="noopener">
              <i className="fa-solid fa-envelope" />
              Email
            </a>

            <a href="#contact">
              <i className="fa-regular fa-comment" />
              Contact
            </a>
          </div>
        </div>

        <div className="hero__right">
          <div className="professional-card">
            <div className="professional-card__heading">
              <span className="v2-status" />
              Current position
            </div>

            <h2>{profile.role}</h2>

            <p className="professional-card__company">
              {profile.company}
            </p>

            <div className="professional-card__row">
              <i className="fa-solid fa-building" />
              <div>
                <small>Work location</small>
                <p>{profile.workLocation}</p>
              </div>
            </div>

            <div className="professional-card__row">
              <i className="fa-solid fa-layer-group" />
              <div>
                <small>Current focus</small>
                <p>{profile.focus}</p>
              </div>
            </div>

            <div className="professional-card__row">
              <i className="fa-solid fa-code" />
              <div>
                <small>Technical background</small>
                <p>Full Stack · Applied AI</p>
              </div>
            </div>

            <a href="#experience" className="professional-card__link">
              View experience <i className="fa-solid fa-arrow-right" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}