import { useEffect, useRef } from "react";

export default function ProjectModal({ project, onClose, onShowToast }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const isOpen = Boolean(project);
  const isLiveDisabled = !project || project.liveUrl === "#";

  return (
    <div
      className={`modal-backdrop${isOpen ? " is-open" : ""}`}
      id="project-modal"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-top">
          <div>
            <p className="modal-meta">
              {project ? `${project.categoryLabel} · ${project.year}` : ""}
            </p>
            <h3 className="modal-title" id="modal-title">
              {project ? project.title : ""}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            aria-label="Close project details"
            onClick={onClose}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {project && (
          <>
            <div className="modal-body">
              <p>{project.description}</p>
              <h4 className="modal-subheading">Key Engineering Highlights</h4>
              <ul className="modal-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h4 className="modal-subheading">Stack</h4>
              <ul className="tag-list">
                {project.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-actions">
              <a
                href={isLiveDisabled ? "#projects" : project.liveUrl}
                className="btn-primary"
                target={isLiveDisabled ? undefined : "_blank"}
                rel={isLiveDisabled ? undefined : "noopener noreferrer"}
                aria-disabled={isLiveDisabled || undefined}
                style={isLiveDisabled ? { opacity: 0.55 } : undefined}
                onClick={(e) => {
                  if (isLiveDisabled) {
                    e.preventDefault();
                    onShowToast("Demo link placeholder — update in src/data/portfolioData.js");
                  }
                }}
              >
                {project.liveLabel || "View Live ↗"}
              </a>
              <a
                href={project.repoUrl}
                className="btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Source Code
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
