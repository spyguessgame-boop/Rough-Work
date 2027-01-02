import Icon from "./icons/Icon.jsx";
import Reveal from "./Reveal.jsx";
import { skillGroups, sections } from "../data/portfolio.js";

export default function Skills() {
  return (
    <section id="skills" className="tile tile--light">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="section-head__eyebrow">{sections.skills.eyebrow}</p>
            <h2 className="section-head__title">{sections.skills.title}</h2>
          </Reveal>
        </div>

        {skillGroups.map((group, gi) => (
          <div key={group.id} className="skill-group">
            <Reveal delay={gi * 60}>
              <h3 className="skill-group__title">{group.title}</h3>
            </Reveal>
            <Reveal delay={gi * 60 + 60}>
              <div className="skill-grid">
                {group.skills.map((skill) => (
                  <span key={`${group.id}-${skill.name}`} className="skill">
                    <Icon name={skill.icon} size={20} label={undefined} />
                    {skill.name}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
