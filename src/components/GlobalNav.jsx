import { useState } from "react";
import Icon, { LogoMark } from "./icons/Icon.jsx";
import { navItems, site, social } from "../data/portfolio.js";

/* Apple's global-nav: a slim black bar with backdrop blur, pinned to
   the top of every page. Collapses to hamburger below 834px. */
export default function GlobalNav() {
  const [open, setOpen] = useState(false);
  const links = navItems.filter((item) => item.id !== "hero");

  return (
    <>
      <header className="globalnav">
        <nav className="globalnav__inner" aria-label="Primary">
          <a href="#hero" className="brand" aria-label="Back to top">
            <LogoMark size={20} color="#ffffff" />
            <span className="brand__name">{site.owner || "Tirth Patel"}</span>
          </a>

          <ul className="globalnav__links">
            {links.map((item) => (
              <li key={item.id}>
                <a className="globalnav__link" href={`#${item.id}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="globalnav__actions">
            {site.resumeUrl && site.resumeUrl !== "#" && (
              <a
                className="globalnav__icon"
                href={site.resumeUrl}
                aria-label="Resume"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="download" size={16} />
              </a>
            )}
            {social
              .filter((s) => s.id === "github")
              .map((s) => (
                <a
                  key={s.id}
                  className="globalnav__icon"
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                >
                  <Icon name={s.icon} size={16} />
                </a>
              ))}
          </div>

          <button
            className="globalnav__burger"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <Icon name={open ? "close" : "menu"} size={18} />
          </button>
        </nav>
      </header>

      {open && (
        <div className="globalnav__mobile" aria-label="Mobile menu">
          <ul className="globalnav__mobile-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  className="globalnav__mobile-link"
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="globalnav__mobile-social">
            {social.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
              >
                <Icon name={s.icon} size={22} />
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
