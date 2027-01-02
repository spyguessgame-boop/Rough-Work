import { projects, sections } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import SmartImage from "./SmartImage.jsx";
import Icon from "./icons/Icon.jsx";

export default function Projects() {
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="tile tile--parchment">
      <div className="container-wide">
        <div className="section-head">
          <Reveal>
            <p className="section-head__eyebrow">{sections.projects.eyebrow}</p>
            <h2 className="section-head__title">{sections.projects.title}</h2>
          </Reveal>
        </div>

        <div className="projects__grid">
          {rest.map((project, i) => (
            <Reveal key={project.id} delay={i * 80} className="project-card">
              <div className="project-card__media">
                <SmartImage
                  src={project.image}
                  alt={`${project.title} cover`}
                  seed={project.title}
                  caption={project.technologies[0]}
                />
              </div>
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__desc">{project.description}</p>
              <p className="project-card__tech">
                {project.technologies.join(" · ")}
              </p>
              <div className="project-card__links">
                <a
                  className="project-card__link"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                  <Icon name="external" size={13} />
                </a>
                {project.liveDemo && project.liveDemo !== "#" && (
                  <a className="project-card__link" href={project.liveDemo}>
                    Live demo
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
