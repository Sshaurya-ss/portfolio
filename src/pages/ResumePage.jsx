import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS,
} from "../data/portfolioData";
import { copyTextToClipboard } from "../utils/copyText";

export default function ResumePage({ onShowToast }) {
  useEffect(() => {
    document.title = `Resume — ${PROFILE.fullName}`;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const resumeProjects = PROJECTS.slice(0, 3);
  const resumeAchievements = ACHIEVEMENTS.filter((item) => Boolean(item.resumeLine));

  function handleCopyEmail() {
    copyTextToClipboard(PROFILE.email)
      .then(() => onShowToast(`Copied ${PROFILE.email}`))
      .catch(() => onShowToast(`Copy manually: ${PROFILE.email}`));
  }

  return (
    <main id="resume-content" className="resume-page-main">
      <div className="container">
        {/* Toolbar (automatically hidden in @media print) */}
        <div className="resume-toolbar">
          <div className="resume-toolbar-left">
            <Link to="/" className="resume-breadcrumb">
              ← Back to Portfolio
            </Link>
            <span className="resume-updated">Curriculum Vitae · Print-ready A4 format</span>
          </div>

          <div className="resume-toolbar-actions">
            <button type="button" className="btn-secondary" onClick={handleCopyEmail}>
              Copy Email
            </button>
            <button
              type="button"
              className="btn-primary"
              id="print-resume-btn"
              onClick={() => window.print()}
            >
              Print / Save as PDF
            </button>
          </div>
        </div>

        {/* Crisp Printable Paper Sheet */}
        <article className="resume-sheet" aria-label={`Resume of ${PROFILE.fullName}`}>
          <header className="resume-header" data-hb-section data-hb-label="Header">
            <div>
              <h1 className="resume-name">{PROFILE.fullName}</h1>
              <p className="resume-headline">{PROFILE.resumeHeadline}</p>
            </div>

            <div className="resume-contact-block">
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <span>{PROFILE.location}</span>
              <a href={PROFILE.github.url} target="_blank" rel="noopener noreferrer">
                {PROFILE.github.label}
              </a>
              <a href={PROFILE.linkedin.url} target="_blank" rel="noopener noreferrer">
                {PROFILE.linkedin.label}
              </a>
              <Link to="/">{PROFILE.websiteLabel}</Link>
            </div>
          </header>

          {/* Summary */}
          <section className="resume-section" data-hb-section data-hb-label="Summary">
            <h2 className="resume-section-title">Summary</h2>
            <p className="resume-summary">{PROFILE.summary}</p>
          </section>

          {/* Technical Skills */}
          <section className="resume-section" data-hb-section data-hb-label="Skills">
            <h2 className="resume-section-title">Technical Skills</h2>
            <div className="skills-table">
              {SKILLS.map((row) => (
                <div key={row.category} style={{ display: "contents" }}>
                  <span className="skills-category">{row.category}</span>
                  <span className="skills-items">{row.items}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="resume-section" data-hb-section data-hb-label="Experience">
            <h2 className="resume-section-title">Experience</h2>
            {EXPERIENCE.map((item) => (
              <div key={`${item.role}-${item.period}`} className="resume-entry">
                <div className="resume-entry-head">
                  <h3 className="resume-entry-title">{item.role}</h3>
                  <span className="resume-entry-date">{item.period}</span>
                </div>
                <p className="resume-entry-sub">
                  {item.company} · {item.location}
                </p>
                <ul className="resume-bullets">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Selected Projects */}
          <section className="resume-section" data-hb-section data-hb-label="Projects">
            <h2 className="resume-section-title">Selected Projects</h2>
            {resumeProjects.map((project) => (
              <div key={project.id} className="resume-entry">
                <div className="resume-entry-head">
                  <h3 className="resume-entry-title">{project.resumeTitle}</h3>
                  <span className="resume-entry-date">{project.resumeStack}</span>
                </div>
                <ul className="resume-bullets">
                  {project.resumeBullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Education & Achievements */}
          <section className="resume-section" data-hb-section data-hb-label="Education">
            <div className="resume-two-col">
              <div>
                <h2 className="resume-section-title">Education</h2>
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="resume-entry">
                    <div className="resume-entry-head">
                      <h3 className="resume-entry-title">{edu.degree}</h3>
                      <span className="resume-entry-date">{edu.period}</span>
                    </div>
                    <p className="resume-entry-sub">{edu.school}</p>
                    <ul className="resume-bullets">
                      <li>{edu.coursework}</li>
                    </ul>
                  </div>
                ))}
              </div>

              <div>
                <h2 className="resume-section-title">Achievements</h2>
                <ul className="resume-bullets">
                  {resumeAchievements.map((item) => (
                    <li key={item.title}>{item.resumeLine}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
