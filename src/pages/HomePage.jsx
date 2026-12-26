import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import IntroSection from "../components/IntroSection";
import ProjectsSection from "../components/ProjectsSection";
import ExperienceSection from "../components/ExperienceSection";
import AchievementsSection from "../components/AchievementsSection";
import ContactSection from "../components/ContactSection";
import ProjectModal from "../components/ProjectModal";
import { PROFILE } from "../data/portfolioData";

export default function HomePage({ onShowToast, onLayoutChange }) {
  const location = useLocation();
  const [selectedProject, setSelectedProject] = useState(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    document.title = `${PROFILE.fullName} — Software Engineer`;
  }, []);

  // Scroll smoothly to hash section when navigating from /resume
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    return undefined;
  }, [location.pathname, location.hash]);

  // Scroll-reveal observer for sections and cards
  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectProject = useCallback((project, triggerEl) => {
    triggerRef.current = triggerEl || null;
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    const el = triggerRef.current;
    triggerRef.current = null;
    window.setTimeout(() => el?.focus(), 0);
  }, []);

  return (
    <main id="main-content">
      <IntroSection />
      <ProjectsSection
        onSelectProject={handleSelectProject}
        onLayoutChange={onLayoutChange}
      />
      <ExperienceSection />
      <AchievementsSection />
      <ContactSection onShowToast={onShowToast} />

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseModal}
        onShowToast={onShowToast}
      />
    </main>
  );
}
