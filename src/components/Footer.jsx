import { contact, navItems, social } from "../data/portfolio.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__cols">
          <div className="footer__col">
            <h4>Explore</h4>
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="footer__col">
            <h4>Elsewhere</h4>
            {social.map((s) => (
              <a key={s.id} href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>

          <div className="footer__col">
            <h4>Contact</h4>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <p>{contact.phone}</p>
            <p>{contact.location}</p>
          </div>
        </div>

        <div className="footer__legal">
          <span>Copyright © {year} Tirth Patel. All rights reserved.</span>
          <span>
            Designed in an Apple-inspired design language. Built with React.
          </span>
        </div>
      </div>
    </footer>
  );
}
