import { useEffect, useRef, useState } from "react";
import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiImage,
  FiMaximize2,
  FiX,
} from "react-icons/fi";
import { featuredProjects, otherProjects } from "../../data/projects.js";
import "./Projects.css";

function FeaturedProjectCard({ project, onPreviewClick }) {
  return (
    <article className="project-card">
      <div className="project-preview">
        {project.image ? (
          <button
            type="button"
            className="project-preview-btn"
            onClick={() => onPreviewClick(project)}
            aria-label={`View larger preview of ${project.name}`}
          >
            <img
              src={project.image}
              alt={`${project.name} website screenshot`}
              className="project-preview-img"
              loading="lazy"
            />
            <span className="project-preview-zoom" aria-hidden="true">
              <FiMaximize2 size={14} />
            </span>
          </button>
        ) : (
          <div className="project-preview-slot" aria-label={`${project.name} screenshot slot`}>
            <FiImage size={24} aria-hidden="true" />
            <span>Screenshot Coming Soon</span>
          </div>
        )}
      </div>

      <div className="project-card-body">
        <h3 className="project-name">
          <span className="project-number">{project.number}.</span>
          <span>{project.name}</span>
        </h3>
        <p className="project-card-desc">{project.description}</p>

        <div className="project-card-footer">
          <div className="project-card-tech">
            {project.tech.map((t) => (
              <span key={t} className="tech-chip">
                {t}
              </span>
            ))}
          </div>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card-view"
            aria-label={`${project.ctaLabel || "View Live Project"}: ${project.name} (opens in a new tab)`}
          >
            {project.ctaLabel || "View Live Project"}
            <FiArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

function OtherProjectCard({ project }) {
  return (
    <article className="other-project-card">
      {project.category && (
        <span className="other-project-category">{project.category}</span>
      )}
      <h4 className="other-project-name">{project.name}</h4>
      <p className="other-project-desc">{project.description}</p>

      <div className="other-project-footer">
        {project.tech && project.tech.length > 0 && (
          <div className="project-card-tech">
            {project.tech.map((t) => (
              <span key={t} className="tech-chip">
                {t}
              </span>
            ))}
          </div>
        )}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card-view"
          aria-label={`View Project: ${project.name} (opens in a new tab)`}
        >
          View Project
          <FiArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function OtherProjectsCarousel({ projects }) {
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== "undefined" && window.innerWidth <= 768 ? 1 : 2
  );
  const [index, setIndex] = useState(0);
  const [withTransition, setWithTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef(null);

  const total = projects.length;
  const extendedProjects = [...projects, ...projects.slice(0, visibleCount)];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onMotionChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onMotionChange);

    const onResize = () => {
      setVisibleCount(window.innerWidth <= 768 ? 1 : 2);
    };
    window.addEventListener("resize", onResize);

    return () => {
      mq.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const handleNext = () => {
    setIsPaused(true);
    setWithTransition(!prefersReducedMotion);
    setIndex((prev) => (prev >= total ? total : prev + 1));
  };

  const handlePrev = () => {
    setIsPaused(true);
    if (index <= 0) {
      setWithTransition(false);
      setIndex(total);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setWithTransition(!prefersReducedMotion);
          setIndex(total - 1);
        });
      });
    } else {
      setWithTransition(!prefersReducedMotion);
      setIndex((prev) => prev - 1);
    }
  };

  const handleTransitionEnd = () => {
    if (index >= total) {
      setWithTransition(false);
      setIndex(0);
    }
  };

  useEffect(() => {
    if (isPaused || isHoveredOrFocused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setWithTransition(true);
      setIndex((prev) => (prev >= total ? total : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, isHoveredOrFocused, prefersReducedMotion, total]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const slideWidthPercent = 100 / visibleCount;

  return (
    <div
      className="carousel-wrapper"
      onMouseEnter={() => setIsHoveredOrFocused(true)}
      onMouseLeave={() => setIsHoveredOrFocused(false)}
      onFocus={() => setIsHoveredOrFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsHoveredOrFocused(false);
        }
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Other Projects"
    >
      <div
        className="carousel-viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="carousel-track"
          style={{
            transform: `translateX(-${index * slideWidthPercent}%)`,
            transition: withTransition ? "transform 0.55s cubic-bezier(0.25, 0.8, 0.25, 1)" : "none",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {extendedProjects.map((project, i) => (
            <div
              key={`${project.number}-${i}`}
              className="carousel-slide"
              style={{ flex: `0 0 ${slideWidthPercent}%` }}
            >
              <OtherProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-controls">
        <button
          type="button"
          className="carousel-btn"
          onClick={handlePrev}
          aria-label="Previous project"
        >
          <FiChevronLeft size={18} />
        </button>

        <button
          type="button"
          className="carousel-btn"
          onClick={handleNext}
          aria-label="Next project"
        >
          <FiChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

export default function Projects() {
  const [previewProject, setPreviewProject] = useState(null);

  useEffect(() => {
    if (!previewProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPreviewProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewProject]);

  return (
    <section id="projects" className="projects-section">
      <div className="projects-inner">
        <h2 className="section-title projects-heading">Featured Projects</h2>
        <p className="projects-subtitle">
          A selection of responsive web applications and sites I&apos;ve built and shipped.
        </p>

        <div className="projects-grid">
          {featuredProjects.map((project) => (
            <FeaturedProjectCard
              key={project.number}
              project={project}
              onPreviewClick={setPreviewProject}
            />
          ))}
        </div>

        <div className="other-projects-block">
          <h3 className="other-projects-title">Other Projects</h3>
          <p className="other-projects-subtitle">
            More websites I&apos;ve contributed to across different industries.
          </p>
          <OtherProjectsCarousel projects={otherProjects} />
        </div>
      </div>

      {previewProject && (
        <div
          className="lightbox-backdrop"
          onClick={() => setPreviewProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${previewProject.name} screenshot preview`}
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-header">
              <h4 className="lightbox-title">{previewProject.name}</h4>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setPreviewProject(null)}
                aria-label="Close preview"
              >
                <FiX size={20} />
              </button>
            </div>
            <div className="lightbox-img-wrap">
              <img
                src={previewProject.image}
                alt={`${previewProject.name} full screenshot`}
                className="lightbox-img"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
