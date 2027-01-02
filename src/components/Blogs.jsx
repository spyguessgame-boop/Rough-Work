import { useEffect, useRef, useState } from "react";
import { blogs, sections } from "../data/portfolio.js";
import Icon from "./icons/Icon.jsx";
import Reveal from "./Reveal.jsx";
import SmartImage from "./SmartImage.jsx";

/* Writing section — Apple's editors'-choice carousel pattern:
   snap-scrolling cards, hidden scrollbar, and the signature 44px
   translucent circular control buttons from the design system. */
export default function Blogs() {
  const scrollerRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateArrows = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, []);

  const scrollBy = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  if (!blogs.length) return null;

  return (
    <section id="writing" className="tile tile--light">
      <div className="container-wide">
        <div className="blogs__head">
          <div className="section-head" style={{ textAlign: "left", marginBottom: 0 }}>
            <Reveal>
              <p className="section-head__eyebrow">{sections.blogs.eyebrow}</p>
              <h2 className="section-head__title">{sections.blogs.title}</h2>
            </Reveal>
          </div>
          <div className="blogs__arrows">
            <button
              className="arrow-btn"
              onClick={() => scrollBy(-1)}
              disabled={atStart}
              aria-label="Previous articles"
            >
              <Icon name="arrowLeft" size={18} />
            </button>
            <button
              className="arrow-btn"
              onClick={() => scrollBy(1)}
              disabled={atEnd}
              aria-label="Next articles"
            >
              <Icon name="arrowRight" size={18} />
            </button>
          </div>
        </div>

        <Reveal delay={100}>
          <div
            className="carousel"
            ref={scrollerRef}
            onScroll={updateArrows}
          >
            {blogs.map((post) => (
              <a
                key={post.id}
                className="blog-card"
                href={post.link}
                target="_blank"
                rel="noreferrer"
              >
                <div className="blog-card__media">
                  <SmartImage
                    src={post.image}
                    alt=""
                    seed={post.title}
                    caption={post.category}
                  />
                </div>
                <div className="blog-card__meta">
                  <span className="blog-card__category">{post.category}</span>
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="blog-card__title">{post.title}</h3>
                <p className="blog-card__excerpt">{post.excerpt}</p>
                <span className="blog-card__read">
                  Read on Medium
                  <Icon name="arrowRight" size={14} />
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
