import { Link } from "react-router-dom";
import { PROFILE } from "../data/portfolioData";

export default function IntroSection() {
  function scrollToProjects(e) {
    e.preventDefault();
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      className="intro-section"
      id="intro"
      data-hb-section
      data-hb-label="Intro"
      aria-label="Introduction"
    >
      <div className="container intro-grid">
        <div className="intro-quiet">
          <div className="intro-meta-note">
            <span className="tick" aria-hidden="true" />
            <span>00 / Software Portfolio</span>
          </div>
        </div>

        <div className="intro-focus">
          <p className="intro-eyebrow">{PROFILE.role}</p>
          <h1 className="intro-name">
            <span>{PROFILE.firstName}</span>
            <span>{PROFILE.lastName}</span>
          </h1>
          <p className="intro-tagline">{PROFILE.tagline}</p>
        </div>
      </div>

      <div className="container intro-footer">
        <a href="#projects" className="scroll-cue" onClick={scrollToProjects}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
          <span>Scroll to explore</span>
        </a>

        <div className="intro-quick-links">
          <a href="#projects" onClick={scrollToProjects}>
            Selected work
          </a>
          <Link to="/resume">View resume ↗</Link>
        </div>
      </div>
    </section>
  );
}
