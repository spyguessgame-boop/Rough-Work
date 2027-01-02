import { useRef } from "react";
import { projects } from "../data/portfolio.js";
import { useScrollFX } from "../lib/scroll.js";
import Reveal from "./Reveal.jsx";
import SmartImage from "./SmartImage.jsx";
import Icon from "./icons/Icon.jsx";

/* =====================================================================
   FEATURED PROJECT — the Apple Watch-style pinned zoom tile.
   The section pins; the product render scales 0.78 → 1.05 while
   headline, tech chips and CTAs fade up in sequence as you scroll.
   ===================================================================== */

export default function FeaturedProject() {
  const project = projects.find((p) => p.featured) || projects[0];

  const pinRef = useRef(null);
  const mediaRef = useRef(null);
  const headRef = useRef(null);
  const chipsRef = useRef(null);
  const ctasRef = useRef(null);

  useScrollFX(pinRef, (p) => {
    const stage = (from, length) =>
      Math.min(1, Math.max(0, (p - from) / length));

    if (mediaRef.current) {
      mediaRef.current.style.transform = `scale(${0.78 + p * 0.3})`;
      mediaRef.current.style.opacity = 0.35 + p * 0.65;
    }
    if (headRef.current) {
      const t = stage(0.02, 0.2);
      headRef.current.style.opacity = t;
      headRef.current.style.transform = `translateY(${(1 - t) * 34}px)`;
    }
    if (chipsRef.current) {
      chipsRef.current.style.opacity = stage(0.28, 0.22);
      chipsRef.current.style.transform = `translateY(${(1 - stage(0.28, 0.22)) * 18}px)`;
    }
    if (ctasRef.current) {
      ctasRef.current.style.opacity = stage(0.45, 0.2);
      ctasRef.current.style.transform = `translateY(${(1 - stage(0.45, 0.2)) * 18}px)`;
    }
  });

  if (!project) return null;

  return (
    <section id="featured" className="featured" ref={pinRef}>
      <div className="featured__sticky">
        <div ref={headRef} style={{ willChange: "transform, opacity" }}>
          <p className="featured__eyebrow">Featured Project</p>
          <h2 className="featured__title">{project.title}</h2>
          <p className="featured__desc">
            {project.highlight || project.description}
          </p>
        </div>

        <figure
          className="featured__media"
          ref={mediaRef}
          style={{ margin: 0, willChange: "transform, opacity" }}
        >
          <SmartImage
            src={project.image}
            alt={`${project.title} cover`}
            seed={project.title}
          />
        </figure>

        <div
          className="featured__chips"
          ref={chipsRef}
          style={{ willChange: "transform, opacity" }}
        >
          {project.technologies.map((tech) => (
            <span key={tech} className="featured__chip">
              {tech}
            </span>
          ))}
        </div>

        <div
          className="featured__ctas"
          ref={ctasRef}
          style={{ willChange: "transform, opacity" }}
        >
          <a className="btn btn--primary" href={project.github} target="_blank" rel="noreferrer">
            View on GitHub
          </a>
          {project.liveDemo && project.liveDemo !== "#" && (
            <a className="btn btn--ghost on-dark" href={project.liveDemo}>
              Live demo
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
