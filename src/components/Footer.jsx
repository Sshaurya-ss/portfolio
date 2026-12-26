import { Link, useLocation } from "react-router-dom";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  const location = useLocation();
  const isResumePage = location.pathname === "/resume";
  const year = new Date().getFullYear();

  function scrollTop(e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          © {year} {PROFILE.fullName}
        </span>
        <div className="footer-links">
          {isResumePage ? (
            <>
              <Link to="/">← Portfolio</Link>
              <a href="#resume-content" onClick={scrollTop}>
                Back to top ↑
              </a>
            </>
          ) : (
            <>
              <a href="#intro" onClick={scrollTop}>
                Back to top ↑
              </a>
              <Link to="/resume">Resume ↗</Link>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
