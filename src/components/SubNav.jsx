import { useEffect, useState } from "react";
import { navItems } from "../data/portfolio.js";

/* Apple's product-page sub-nav: frosted parchment glass that slides in
   below the global nav once you scroll past the hero. Right side keeps
   a persistent primary pill CTA — the "Buy" of this portfolio. */
export default function SubNav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () =>
      setVisible(window.scrollY > window.innerHeight * 0.62);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = navItems.filter(
    (item) => item.id !== "hero" && item.id !== "contact"
  );

  return (
    <div className={`subnav ${visible ? "subnav--visible" : ""}`}>
      <div className="subnav__inner">
        <a href="#hero" className="subnav__title">
          Tirth Patel
        </a>
        <ul className="subnav__links">
          {links.map((item) => (
            <li key={item.id}>
              <a className="subnav__link" href={`#${item.id}`}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn--primary btn--sm subnav__cta" href="#contact">
          Contact
        </a>
      </div>
    </div>
  );
}
