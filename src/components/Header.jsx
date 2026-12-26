import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { PROFILE } from "../data/portfolioData";
import HeartbeatBar from "./HeartbeatBar";

const SECTION_LINKS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export default function Header({ layoutVersion }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isResumePage = location.pathname === "/resume";

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function handleSectionClick(e, id) {
    e.preventDefault();
    setMenuOpen(false);
    if (!isResumePage) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      window.history.replaceState(null, "", `/#${id}`);
    } else {
      navigate(`/#${id}`);
    }
  }

  function handleBrandClick(e) {
    e.preventDefault();
    setMenuOpen(false);
    if (!isResumePage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
    } else {
      navigate("/");
    }
  }

  return (
    <header className="site-header" id="site-header">
      <div className="header-inner">
        <a
          href={isResumePage ? "/" : "#intro"}
          className="brand-mark"
          aria-label={`${PROFILE.fullName} home`}
          onClick={handleBrandClick}
        >
          <span className="brand-dot" aria-hidden="true" />
          <span>{PROFILE.fullName}</span>
        </a>

        <button
          ref={toggleBtnRef}
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>

        <nav
          className={`site-nav${menuOpen ? " is-open" : ""}`}
          id="site-nav"
          aria-label="Primary navigation"
        >
          {SECTION_LINKS.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              className={`nav-btn${!isResumePage && activeSection === item.id ? " is-active" : ""}`}
              onClick={(e) => handleSectionClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}

          <Link
            to="/resume"
            className={`nav-btn nav-btn--resume${isResumePage ? " is-active" : ""}`}
            aria-current={isResumePage ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <span>Resume</span>
            <span className="ext-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </nav>
      </div>

      <HeartbeatBar
        routeKey={`${location.pathname}-${layoutVersion}`}
        isResumePage={isResumePage}
        onActiveSectionChange={setActiveSection}
      />
    </header>
  );
}
