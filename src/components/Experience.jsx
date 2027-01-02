import { experience, sections } from "../data/portfolio.js";
import Icon from "./icons/Icon.jsx";
import Reveal from "./Reveal.jsx";

export default function Experience() {
  return (
    <section id="experience" className="tile tile--light">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="section-head__eyebrow">{sections.experience.eyebrow}</p>
            <h2 className="section-head__title">{sections.experience.title}</h2>
          </Reveal>
        </div>

        {experience.map((entry, i) => (
          <Reveal key={entry.id} delay={i * 70} className="xp">
            <div className="xp__icon">
              <Icon name={entry.icon} size={26} />
            </div>
            <div className="xp__body">
              <h3 className="xp__org">{entry.org}</h3>
              {entry.totalDuration && <p className="xp__total">{entry.totalDuration}</p>}

              {entry.roles.map((role) => (
                <div key={role.role} className="role">
                  <div className="role__head">
                    <span className="role__name">
                      {role.current && (
                        <span
                          className="role__current-dot"
                          aria-hidden="true"
                          title="Current role"
                        />
                      )}
                      {role.role}
                    </span>
                    <span className="role__duration">{role.duration}</span>
                  </div>
                  <p className="role__desc">{role.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
