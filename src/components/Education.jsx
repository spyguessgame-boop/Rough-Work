import { education, sections } from "../data/portfolio.js";
import Icon from "./icons/Icon.jsx";
import Reveal from "./Reveal.jsx";

export default function Education() {
  return (
    <section id="education" className="tile tile--parchment">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="section-head__eyebrow">{sections.education.eyebrow}</p>
            <h2 className="section-head__title">{sections.education.title}</h2>
          </Reveal>
        </div>

        {education.map((edu, i) => (
          <Reveal key={edu.id} delay={i * 80} className="edu">
            <div className="edu__icon">
              <Icon name={edu.icon || "cap"} size={26} />
            </div>
            <div>
              <h3 className="edu__college">{edu.college}</h3>
              <p className="edu__degree">{edu.degree}</p>
              <p className="edu__branch">{edu.branch}</p>
              <div className="edu__meta">
                <span className="edu__chip">
                  <Icon name="calendar" size={14} />
                  {edu.duration}
                </span>
                {edu.gpa && (
                  <span className="edu__chip">
                    <Icon name="spark" size={14} />
                    {edu.gpa}
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
