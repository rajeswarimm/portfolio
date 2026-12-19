import { useEffect, useRef } from "react";
import gsap from "gsap";
import skills from "../../data/skills.js";
import "./Skills.css";

export default function Skills() {
  const cardRefs = useRef([]);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            gsap.to(entry.target, {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power2.out",
              delay: (index % 2) * 0.08,
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    cardRefs.current.forEach((el) => {
      if (!el) return;
      gsap.set(el, { opacity: 0, y: 20 });
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills-section">
      <div className="skills-inner">
        <h2 className="section-title skills-heading">Technical Skills</h2>
        <p className="skills-subtitle">
          Technologies, concepts, and tools I use to build responsive web applications.
        </p>

        <div className="skills-grid">
          {skills.map((category, i) => {
            const Icon = category.icon;
            return (
              <article
                key={category.key}
                className="skill-card"
                ref={(el) => (cardRefs.current[i] = el)}
              >
                <div className="skill-card-header">
                  <span className="skill-card-icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <h3 className="skill-card-title">{category.label}</h3>
                </div>

                <div className="skills-list">
                  {category.items.map((item) => (
                    <span key={item} className="skill-item">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
