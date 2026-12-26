import { useState } from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../data/portfolioData";
import { copyTextToClipboard } from "../utils/copyText";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection({ onShowToast }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "", mailtoUrl: "" });

  function handleCopy() {
    copyTextToClipboard(PROFILE.email)
      .then(() => {
        setCopied(true);
        onShowToast(`Copied ${PROFILE.email}`);
        window.setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => onShowToast(`Please copy manually: ${PROFILE.email}`));
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim() || "Portfolio Inquiry";
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email, and message.",
        mailtoUrl: "",
      });
      return;
    }

    if (!EMAIL_RE.test(email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
        mailtoUrl: "",
      });
      return;
    }

    const bodyText = `Hi ${PROFILE.firstName},\n\n${message}\n\n— ${name} (${email})`;
    const mailtoUrl =
      `mailto:${encodeURIComponent(PROFILE.email)}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(bodyText)}`;

    setStatus({
      type: "success",
      message: "Ready to send — opening your email client, or ",
      mailtoUrl,
    });
    onShowToast("Draft prepared in your email app");
    setForm({ name: "", email: "", subject: "", message: "" });
    window.location.href = mailtoUrl;
  }

  return (
    <section
      className="content-section"
      id="contact"
      data-hb-section
      data-hb-label="Contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="section-header reveal">
          <div className="section-index-col">
            <div className="section-index">
              <span className="pulse-pip" aria-hidden="true" />
              <span>04 / Get In Touch</span>
            </div>
            <h2 className="section-title" id="contact-heading">
              Contact
            </h2>
          </div>

          <div className="section-desc-col">
            <p className="section-desc">
              Open to software engineering roles, interesting product collaborations, and technical
              conversations. Reach out directly or send a note below.
            </p>
          </div>
        </div>

        <div className="contact-grid">
          <div className="contact-info-col reveal">
            <div className="contact-list">
              <div className="contact-row">
                <span className="contact-label">Email</span>
                <div className="contact-value-group">
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                  <button
                    type="button"
                    className={`copy-btn${copied ? " is-copied" : ""}`}
                    onClick={handleCopy}
                  >
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-label">GitHub</span>
                <div className="contact-value-group">
                  <a href={PROFILE.github.url} target="_blank" rel="noopener noreferrer">
                    {PROFILE.github.label} ↗
                  </a>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-label">LinkedIn</span>
                <div className="contact-value-group">
                  <a href={PROFILE.linkedin.url} target="_blank" rel="noopener noreferrer">
                    {PROFILE.linkedin.label} ↗
                  </a>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-label">Location</span>
                <div className="contact-value-group">
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div>
              <Link to="/resume" className="btn-secondary">
                Open standalone resume ↗
              </Link>
            </div>
          </div>

          <div className="contact-form-col reveal">
            <form id="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                  />
                </div>
                <div className="form-field form-field--full">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    placeholder="Opportunity, project, or hello"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-field form-field--full">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me briefly what you have in mind..."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  Send message
                </button>
                <p
                  className={`form-status${status.type ? ` is-${status.type}` : ""}`}
                  role="status"
                  aria-live="polite"
                >
                  {status.message}
                  {status.mailtoUrl && (
                    <a
                      href={status.mailtoUrl}
                      style={{ textDecoration: "underline", color: "var(--pulse)" }}
                    >
                      click here
                    </a>
                  )}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
