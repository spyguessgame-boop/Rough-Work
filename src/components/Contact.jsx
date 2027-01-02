import { contact, sections, social } from "../data/portfolio.js";
import Icon from "./icons/Icon.jsx";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <Reveal>
          <p className="contact__spark" style={{ margin: 0 }}>
            <Icon name="spark" size={28} />
          </p>
          <p className="section-head__eyebrow" style={{ margin: "0 0 12px" }}>
            {sections.contact.eyebrow}
          </p>
          <h2 className="contact__title">{sections.contact.title}</h2>
          <p className="contact__body">
            Always open to conversations about AI, machine learning, and
            building things that matter. The fastest way to reach me is email.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="contact__cta">
            <a className="btn btn--primary btn--hero" href={`mailto:${contact.email}`}>
              <Icon name="mail" size={17} />
              {contact.email}
            </a>
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div className="contact__meta">
            {contact.phone && (
              <span className="contact__meta-item">
                <Icon name="phone" size={17} />
                {contact.phone}
              </span>
            )}
            <span className="contact__meta-item">
              <Icon name="pin" size={17} />
              {contact.location}
            </span>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div className="social-row">
            {social.map((s) => (
              <a
                key={s.id}
                className="social-chip"
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                title={s.label}
              >
                <Icon name={s.icon} size={20} />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
