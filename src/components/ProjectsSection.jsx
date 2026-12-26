import { useCallback, useEffect, useRef, useState } from "react";
import { PROJECT_FILTERS, PROJECTS } from "../data/portfolioData";

/* Exact entrance directions requested:
   1st slide -> from right, 2nd -> from left, 3rd -> from bottom, 4th -> from top */
const SLIDE_DIRECTIONS = [
  { id: "right", label: "From right", fromX: 105, fromY: 0, outX: -18, outY: 0 },
  { id: "left", label: "From left", fromX: -105, fromY: 0, outX: 18, outY: 0 },
  { id: "bottom", label: "From bottom", fromX: 0, fromY: 105, outX: 0, outY: -18 },
  { id: "top", label: "From top", fromX: 0, fromY: -105, outX: 0, outY: 18 },
];

function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/* Smooth ease with longer reading dwell at exact slide stops */
function smoothSlideProgress(frac) {
  const start = 0.2;
  const end = 0.8;
  const t = clamp01((frac - start) / (end - start));
  return t * t * (3 - 2 * t);
}

function ProjectPreview({ projectId }) {
  if (projectId === "ledger") {
    return (
      <div className="preview-card" aria-hidden="true">
        <div className="preview-head">
          <span>Monthly Cashflow</span>
          <span className="preview-dot" />
        </div>
        <div className="preview-bars">
          <span style={{ height: "42%" }} />
          <span style={{ height: "68%" }} />
          <span style={{ height: "54%" }} />
          <span className="is-accent" style={{ height: "88%" }} />
          <span style={{ height: "61%" }} />
          <span style={{ height: "75%" }} />
        </div>
        <div className="preview-ledger-rows">
          <div>
            <span>Education</span>
            <strong>₹12,400</strong>
          </div>
          <div>
            <span>Food &amp; Travel</span>
            <strong>₹8,150</strong>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "pulseboard") {
    return (
      <div className="preview-card preview-wave" aria-hidden="true">
        <div className="preview-head">
          <span>Latency Waveform</span>
          <span className="preview-dot" />
        </div>
        <svg viewBox="0 0 260 80" fill="none">
          <path
            d="M0 54 H38 L46 44 L54 54 H72 L80 62 L90 14 L100 68 L108 54 H152 L162 42 L170 54 H190 L198 62 L208 20 L218 66 L226 54 H260"
            stroke="#e0483d"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="0"
            y1="54"
            x2="260"
            y2="54"
            stroke="rgba(255,255,255,0.14)"
            strokeDasharray="3 4"
          />
        </svg>
        <div className="preview-metrics">
          <div>
            <span>p50</span>
            <strong>18ms</strong>
          </div>
          <div>
            <span>p95</span>
            <strong>42ms</strong>
          </div>
          <div>
            <span>Uptime</span>
            <strong>99.98%</strong>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "noteshelf") {
    return (
      <div className="preview-card" aria-hidden="true">
        <div className="preview-head">
          <span>Knowledge Workspace</span>
          <span className="preview-dot" />
        </div>
        <div className="preview-doc">
          <span className="preview-doc-line is-title" />
          <span className="preview-doc-line" style={{ width: "92%" }} />
          <span className="preview-doc-line" style={{ width: "76%" }} />
          <span className="preview-doc-line is-accent" />
          <div className="preview-doc-split">
            <span />
            <span />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-card" aria-hidden="true">
      <div className="preview-head">
        <span>Grid Architecture</span>
        <span className="preview-dot" />
      </div>
      <div className="preview-swiss-grid">
        <span className="is-wide" />
        <span className="is-accent" />
        <span />
        <span className="is-wide" />
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

export default function ProjectsSection({ onSelectProject, onLayoutChange }) {
  const sectionRef = useRef(null);
  const slideRefs = useRef([]);
  const progressFillRef = useRef(null);
  const stepHeightRef = useRef(0);
  const isDesktopRef = useRef(true);

  const [activeFilter, setActiveFilter] = useState("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [sectionHeight, setSectionHeight] = useState(null);

  const visibleProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const total = visibleProjects.length;

  /* Apply exact directional transform styles on mobile when switching via arrows/dots */
  const applyMobileSlideStyles = useCallback(
    (targetIdx) => {
      for (let idx = 0; idx < total; idx++) {
        const el = slideRefs.current[idx];
        if (!el) continue;
        const dir = SLIDE_DIRECTIONS[idx % SLIDE_DIRECTIONS.length];

        if (idx === targetIdx) {
          el.style.transform = "translate3d(0%, 0%, 0) scale(1)";
          el.style.opacity = "1";
          el.style.zIndex = "20";
          el.style.pointerEvents = "auto";
        } else if (idx < targetIdx) {
          el.style.transform = `translate3d(${dir.outX}%, ${dir.outY}%, 0) scale(0.95)`;
          el.style.opacity = "0";
          el.style.zIndex = "5";
          el.style.pointerEvents = "none";
        } else {
          el.style.transform = `translate3d(${dir.fromX}%, ${dir.fromY}%, 0) scale(1)`;
          el.style.opacity = "0";
          el.style.zIndex = "10";
          el.style.pointerEvents = "none";
        }
      }
      if (progressFillRef.current) {
        const pct = total > 1 ? (targetIdx / (total - 1)) * 100 : 100;
        progressFillRef.current.style.width = `${pct}%`;
      }
    },
    [total]
  );

  const measureAndSync = useCallback(() => {
    const isDesktop =
      window.innerWidth > 820 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    isDesktopRef.current = isDesktop;

    if (!isDesktop) {
      stepHeightRef.current = 0;
      setSectionHeight(null);
      applyMobileSlideStyles(activeIndex >= total ? 0 : activeIndex);
      onLayoutChange?.();
      return;
    }

    const headerH = document.querySelector(".site-header")?.offsetHeight || 106;
    const stickyH = Math.max(540, Math.min(920, window.innerHeight - headerH));
    // Longer runway per slide makes scrolling feel relaxed and deliberate
    const stepH = Math.round(Math.max(960, window.innerHeight * 1.5));
    stepHeightRef.current = stepH;

    // Runway height gives one crisp vertical scroll step per full slide transition
    const runway = stickyH + Math.max(0, total - 1) * stepH;
    setSectionHeight(runway);
    onLayoutChange?.();
  }, [total, activeIndex, applyMobileSlideStyles, onLayoutChange]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(measureAndSync);
    window.addEventListener("resize", measureAndSync);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", measureAndSync);
    };
  }, [activeFilter, measureAndSync]);

  // Continuous scroll-linked directional slide engine with smooth delayed inertia (Desktop)
  useEffect(() => {
    let rafId = null;
    let currentScrolled = null;
    let currentEntryP = null;

    function getTargetValues() {
      const section = sectionRef.current;
      if (!section) return null;
      const headerH = document.querySelector(".site-header")?.offsetHeight || 106;
      const rect = section.getBoundingClientRect();
      const stepH = stepHeightRef.current || Math.max(960, window.innerHeight * 1.5);
      const maxScroll = Math.max(0, (total - 1) * stepH);
      const entryDistance = Math.max(360, window.innerHeight * 0.72);
      const targetEntryP = clamp01((headerH + entryDistance - rect.top) / entryDistance);
      const targetScrolled = Math.min(maxScroll, Math.max(0, headerH - rect.top));
      return { stepH, maxScroll, targetEntryP, targetScrolled };
    }

    function renderSlides(scrolled, entryRawP, stepH, maxScroll) {
      const entryP = easeOutCubic(entryRawP);

      if (total <= 1 || maxScroll <= 1) {
        const el = slideRefs.current[0];
        if (el) {
          const x = (1 - entryP) * 90;
          el.style.transform = `translate3d(${x}%, 0%, 0) scale(1)`;
          el.style.opacity = "1";
          el.style.zIndex = "20";
          el.style.pointerEvents = "auto";
        }
        if (progressFillRef.current) progressFillRef.current.style.width = "100%";
        setActiveIndex(0);
        return;
      }

      const overallPct = (scrolled / maxScroll) * 100;
      if (progressFillRef.current) {
        progressFillRef.current.style.width = `${overallPct}%`;
      }

      const raw = scrolled / stepH;
      const currentTransition = Math.min(total - 2, Math.floor(raw));
      const frac = raw - currentTransition;
      const p = smoothSlideProgress(frac);

      const nextActiveIdx = Math.min(total - 1, Math.max(0, Math.round(raw)));
      setActiveIndex((prev) => (prev === nextActiveIdx ? prev : nextActiveIdx));

      for (let idx = 0; idx < total; idx++) {
        const el = slideRefs.current[idx];
        if (!el) continue;

        const dir = SLIDE_DIRECTIONS[idx % SLIDE_DIRECTIONS.length];

        if (scrolled <= 0.5) {
          // Stage entry phase: Slide 01 glides in from the RIGHT
          if (idx === 0) {
            const x = (1 - entryP) * 88;
            el.style.transform = `translate3d(${x}%, 0%, 0) scale(1)`;
            el.style.opacity = "1";
            el.style.zIndex = "20";
            el.style.pointerEvents = "auto";
          } else {
            el.style.transform = `translate3d(${dir.fromX}%, ${dir.fromY}%, 0) scale(1)`;
            el.style.opacity = "0";
            el.style.zIndex = String(10 + idx);
            el.style.pointerEvents = "none";
          }
        } else if (idx < currentTransition) {
          el.style.transform = `translate3d(${dir.outX}%, ${dir.outY}%, 0) scale(0.92)`;
          el.style.opacity = "0";
          el.style.zIndex = String(1);
          el.style.pointerEvents = "none";
        } else if (idx === currentTransition) {
          const nextDir = SLIDE_DIRECTIONS[(idx + 1) % SLIDE_DIRECTIONS.length];
          const pushX = nextDir.fromX === 0 ? 0 : nextDir.fromX > 0 ? -16 * p : 16 * p;
          const pushY = nextDir.fromY === 0 ? 0 : nextDir.fromY > 0 ? -16 * p : 16 * p;
          const scale = 1 - 0.05 * p;
          const opacity = 1 - 0.72 * p;
          el.style.transform = `translate3d(${pushX}%, ${pushY}%, 0) scale(${scale})`;
          el.style.opacity = String(opacity);
          el.style.zIndex = String(20 + idx);
          el.style.pointerEvents = p < 0.45 ? "auto" : "none";
        } else if (idx === currentTransition + 1) {
          const x = dir.fromX * (1 - p);
          const y = dir.fromY * (1 - p);
          el.style.transform = `translate3d(${x}%, ${y}%, 0) scale(1)`;
          el.style.opacity = p > 0.005 ? "1" : "0";
          el.style.zIndex = String(20 + idx);
          el.style.pointerEvents = p >= 0.45 ? "auto" : "none";
        } else {
          el.style.transform = `translate3d(${dir.fromX}%, ${dir.fromY}%, 0) scale(1)`;
          el.style.opacity = "0";
          el.style.zIndex = String(10 + idx);
          el.style.pointerEvents = "none";
        }
      }
    }

    function stepFrame() {
      rafId = null;
      if (!isDesktopRef.current) return;

      const targets = getTargetValues();
      if (!targets) return;

      if (currentScrolled === null || currentEntryP === null) {
        currentScrolled = targets.targetScrolled;
        currentEntryP = targets.targetEntryP;
      } else {
        // Gentle lerp damping creates a delayed, weighted slide feel
        const damping = 0.08;
        currentScrolled += (targets.targetScrolled - currentScrolled) * damping;
        currentEntryP += (targets.targetEntryP - currentEntryP) * damping;

        if (Math.abs(targets.targetScrolled - currentScrolled) < 0.25) {
          currentScrolled = targets.targetScrolled;
        }
        if (Math.abs(targets.targetEntryP - currentEntryP) < 0.001) {
          currentEntryP = targets.targetEntryP;
        }
      }

      renderSlides(currentScrolled, currentEntryP, targets.stepH, targets.maxScroll);

      const settled =
        currentScrolled === targets.targetScrolled && currentEntryP === targets.targetEntryP;
      if (!settled) {
        rafId = window.requestAnimationFrame(stepFrame);
      }
    }

    function onScroll() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(stepFrame);
      }
    }

    stepFrame();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [total, sectionHeight]);

  // Keep mobile slides synced when index or filter changes
  useEffect(() => {
    if (!isDesktopRef.current) {
      applyMobileSlideStyles(activeIndex);
    }
  }, [activeIndex, total, applyMobileSlideStyles]);

  function scrollToProjectIndex(idx) {
    const clamped = Math.min(total - 1, Math.max(0, idx));
    const section = sectionRef.current;
    if (!section) return;

    if (isDesktopRef.current) {
      const headerH = document.querySelector(".site-header")?.offsetHeight || 106;
      const targetY = section.offsetTop - headerH + clamped * stepHeightRef.current;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    } else {
      setActiveIndex(clamped);
    }
  }

  function handleFilterClick(filterId) {
    setActiveFilter(filterId);
    setActiveIndex(0);
    if (isDesktopRef.current && sectionRef.current) {
      const headerH = document.querySelector(".site-header")?.offsetHeight || 106;
      const topY = sectionRef.current.offsetTop - headerH;
      if (window.scrollY > topY + 20) {
        window.scrollTo({ top: topY, behavior: "smooth" });
      }
    }
  }

  const currentDirLabel = SLIDE_DIRECTIONS[activeIndex % SLIDE_DIRECTIONS.length].label;

  return (
    <section
      ref={sectionRef}
      className="projects-section"
      id="projects"
      data-hb-section
      data-hb-label="Projects"
      aria-labelledby="projects-heading"
      style={sectionHeight ? { height: `${sectionHeight}px` } : undefined}
    >
      <div className="projects-sticky-frame">
        {/* Compact Header + Category Filters + Slide Controls */}
        <div className="container projects-top-bar">
          <div className="projects-heading-group">
            <div className="section-index">
              <span className="pulse-pip" aria-hidden="true" />
              <span>01 / Selected Work</span>
            </div>
            <h2 className="section-title" id="projects-heading">
              Projects
            </h2>
          </div>

          <div className="projects-controls">
            <div className="filter-bar" role="group" aria-label="Filter projects by category">
              {PROJECT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    className={`filter-btn${isActive ? " is-active" : ""}`}
                    aria-pressed={isActive}
                    onClick={() => handleFilterClick(filter.id)}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className="projects-nav-controls" aria-label="Project slide navigation">
              <button
                type="button"
                className="proj-arrow-btn"
                aria-label="Previous project"
                disabled={activeIndex <= 0}
                onClick={() => scrollToProjectIndex(activeIndex - 1)}
              >
                ←
              </button>
              <span className="proj-counter" aria-live="polite">
                <strong>{String(activeIndex + 1).padStart(2, "0")}</strong> /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="proj-arrow-btn"
                aria-label="Next project"
                disabled={activeIndex >= total - 1}
                onClick={() => scrollToProjectIndex(activeIndex + 1)}
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Full Single-Slide Stage (Right -> Left -> Bottom -> Top) */}
        <div className="projects-viewport">
          <div className="projects-stage">
            {visibleProjects.map((project, idx) => {
              const dir = SLIDE_DIRECTIONS[idx % SLIDE_DIRECTIONS.length];
              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  className={`project-display${idx === activeIndex ? " is-active" : ""}`}
                  tabIndex={idx === activeIndex ? 0 : -1}
                  role="button"
                  aria-label={`Open details for ${project.title}`}
                  onClick={(e) => onSelectProject(project, e.currentTarget)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProject(project, e.currentTarget);
                    }
                  }}
                >
                  <div className="project-display-info">
                    <div>
                      <div className="project-meta">
                        <span className="project-meta-index">
                          <span className="index-num">{project.index}</span>
                          <span>· {project.year}</span>
                        </span>
                        <div className="project-meta-right">
                          <span className="project-dir-tag">{dir.label}</span>
                          <span className="project-category">{project.categoryLabel}</span>
                        </div>
                      </div>
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-summary">{project.summary}</p>
                    </div>

                    <div className="project-footer">
                      <ul className="tag-list">
                        {project.cardTags.map((tag) => (
                          <li key={tag} className="tag">
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <span className="project-action">View details →</span>
                    </div>
                  </div>

                  <div className="project-display-visual">
                    <ProjectPreview projectId={project.id} />
                    <span className="proj-visual-num" aria-hidden="true">
                      {project.index}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Progress Rail & Direct Slide Selector Dots */}
        <div className="container projects-bottom-bar">
          <div className="projects-progress-track" aria-hidden="true">
            <div className="projects-progress-fill" ref={progressFillRef} />
          </div>

          <div className="projects-dots" role="tablist" aria-label="Jump to project slide">
            {visibleProjects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Slide ${project.index}: ${project.title}`}
                className={`proj-dot-btn${idx === activeIndex ? " is-active" : ""}`}
                onClick={() => scrollToProjectIndex(idx)}
              />
            ))}
          </div>

          <span className="projects-scroll-hint" aria-hidden="true">
            {currentDirLabel} · Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
