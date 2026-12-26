import { ACHIEVEMENTS } from "../data/portfolioData";

export default function AchievementsSection() {
  return (
    <section
      className="content-section"
      id="achievements"
      data-hb-section
      data-hb-label="Achievements"
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <div className="section-header reveal">
          <div className="section-index-col">
            <div className="section-index">
              <span className="pulse-pip" aria-hidden="true" />
              <span>03 / Milestones</span>
            </div>
            <h2 className="section-title" id="achievements-heading">
              Achievements
            </h2>
          </div>

          <div className="section-desc-col">
            <p className="section-desc">
              Selected recognitions, competitive programming milestones, hackathon finishes, and
              technical certifications.
            </p>
          </div>
        </div>

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((item) => (
            <article key={item.title} className="achievement-item reveal">
              <div>
                <div className="achievement-top">
                  <span>{item.kind}</span>
                  <span className="achievement-year">{item.year}</span>
                </div>
                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-detail">{item.detail}</p>
              </div>
              <div className="achievement-issuer">{item.issuer}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
