import { useRef } from "react";
import { hero } from "../data/portfolio.js";
import { useScrollFX } from "../lib/scroll.js";
import RoleRotator from "./RoleRotator.jsx";
import SmartImage from "./SmartImage.jsx";

/* =====================================================================
   HERO — the Apple product-page opening.
   The tile pins to the viewport; as you scroll, the name zooms toward
   you (scale 1 → 1.5) and dissolves while the photo parallaxes back,
   then the page continues into the next tile. Scroll IS the timeline.
   ===================================================================== */

export default function Hero() {
  const pinRef = useRef(null);
  const nameRef = useRef(null);
  const textRef = useRef(null);
  const mediaRef = useRef(null);

  useScrollFX(pinRef, (p) => {
    const fade = (v) => Math.min(1, Math.max(0, v));

    if (nameRef.current) {
      nameRef.current.style.opacity = fade(1 - p * 1.1);
      nameRef.current.style.transform = `scale(${1 + p * 0.5})`;
    }
    if (textRef.current) {
      textRef.current.style.opacity = fade(1 - p * 1.4);
      textRef.current.style.transform = `translateY(${-p * 30}px)`;
    }
    if (mediaRef.current) {
      mediaRef.current.style.opacity = fade(1 - p * 0.8);
      mediaRef.current.style.transform = `translateY(${-p * 16}px) scale(${1 + p * 0.07})`;
    }
  });

  return (
    <section id="hero" className="hero" ref={pinRef}>
      <div className="hero__sticky">
        <div className="hero__content">
          <div className="hero__text" ref={textRef}>
            <p className="hero__eyebrow">{hero.title}</p>
            <h1 className="t-hero hero__name" ref={nameRef}>
              <span className="hero__name-inner">{hero.name}</span>
            </h1>
            <p className="hero__role">
              <RoleRotator roles={hero.roles} />
            </p>
            <p className="hero__tagline">{hero.tagline}</p>
            <div className="hero__ctas">
              <a className="btn btn--primary" href="#projects">
                View my work
              </a>
              <a className="btn btn--ghost" href="#contact">
                Get in touch
              </a>
            </div>
          </div>
          <figure className="hero__media" ref={mediaRef} style={{ margin: 0 }}>
            <div className="hero__media-inner">
              <SmartImage
                src={hero.photo}
                alt={`Portrait of ${hero.name}`}
                seed={hero.name}
                className="hero__photo"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
