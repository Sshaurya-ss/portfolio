import { EXPERIENCE } from "../data/portfolioData";

export default function ExperienceSection() {
  return (
    <section
      className="content-section"
      id="experience"
      data-hb-section
      data-hb-label="Experience"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="section-header reveal">
          <div className="section-index-col">
            <div className="section-index">
              <span className="pulse-pip" aria-hidden="true" />
              <span>02 / Career Path</span>
            </div>
            <h2 className="section-title" id="experience-heading">
              Experience
            </h2>
          </div>

          <div className="section-desc-col">
            <p className="section-desc">
              Roles focused on shipping dependable production software, sharpening frontend
              performance, and building clean developer workflows from prototype to deployment.
            </p>
          </div>
        </div>

        <div className="timeline">
          {EXPERIENCE.map((item) => (
            <article key={`${item.role}-${item.period}`} className="timeline-item reveal">
              <div className="timeline-period-col">
                <span className="timeline-period">{item.period}</span>
                <span className="timeline-location">{item.location}</span>
              </div>
              <div className="timeline-content-col">
                <div className="timeline-role-row">
                  <h3 className="timeline-role">{item.role}</h3>
                  <span className="timeline-company">{item.company}</span>
                </div>
                <ul className="timeline-bullets">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <ul className="tag-list">
                  {item.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
