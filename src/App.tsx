import { CustomCursor } from "./components/CustomCursor";
import { Loader } from "./components/Loader";
import { Navbar } from "./components/Navbar";
import { AuroraBackground } from "./components/AuroraBackground";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Timeline } from "./sections/Timeline";
import { Skills } from "./sections/Skills";
import { Experience } from "./sections/Experience";
import { Projects } from "./sections/Projects";
import { Stats } from "./sections/Stats";
import { Achievements } from "./sections/Achievements";
import { Testimonials } from "./sections/Testimonials";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { useLenis } from "./hooks/useLenis";

export default function App() {
  useLenis();

  return (
    <>
      <Loader />
      <CustomCursor />
      <AuroraBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Timeline />
        <Skills />
        <Experience />
        <Projects />
        <Stats />
        <Achievements />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
