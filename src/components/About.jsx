import Icon from "./icons/Icon.jsx";
import Reveal from "./Reveal.jsx";
import Counter from "./Counter.jsx";
import { about, sections } from "../data/portfolio.js";

export default function About() {
  return (
    <section id="about" className="tile tile--parchment">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="section-head__eyebrow">{sections.about.eyebrow}</p>
            <h2 className="section-head__title">{sections.about.title}</h2>
          </Reveal>
        </div>

        <div className="about__grid">
          <Reveal delay={80}>
            <p className="about__description">{about.description}</p>
          </Reveal>

          <Reveal delay={160}>
            <div className="about__meta">
              <div className="about__meta-row">
                <Icon name="pin" size={20} />
                <div>
                  <span className="about__meta-label">Location</span>
                  <span className="about__meta-value">{about.location}</span>
                </div>
              </div>
              <div className="about__meta-row">
                <Icon name="globe" size={20} />
                <div>
                  <span className="about__meta-label">Timezone</span>
                  <span className="about__meta-value">{about.timezone}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="stats">
          {about.stats.map((stat, i) => (
            <Reveal key={stat.id} delay={i * 90} className="stat">
              <Icon name={stat.icon} size={24} />
              <span className="stat__value">
                <Counter value={stat.value} />
              </span>
              <span className="stat__label">{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
