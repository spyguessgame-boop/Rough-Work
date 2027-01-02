import GlobalNav from "./components/GlobalNav.jsx";
import SubNav from "./components/SubNav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import FeaturedProject from "./components/FeaturedProject.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Education from "./components/Education.jsx";
import Blogs from "./components/Blogs.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

/* Section pulse — Apple's light/dark tile alternation:
   white hero → parchment about → white skills → dark featured →
   parchment projects → white experience → parchment education →
   white writing → dark contact → parchment footer. */
export default function App() {
  return (
    <>
      <a
        href="#about"
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          overflow: "hidden",
          clip: "rect(0 0 0 0)",
          whiteSpace: "nowrap"
        }}
      >
        Skip to content
      </a>
      <GlobalNav />
      <SubNav />
      <main>
        <Hero />
        <About />
        <Skills />
        <FeaturedProject />
        <Projects />
        <Experience />
        <Education />
        <Blogs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
