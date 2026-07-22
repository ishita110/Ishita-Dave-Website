import Starfield from "./components/Starfield";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
// import GalaxySelect from "./components/GalaxySelect";
import ExperienceGalaxy from "./components/ExperienceGalaxy";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import ProjectDetail from "./components/ProjectDetail";
import ExperienceDetail from "./components/ExperienceDetail";
import { SmoothScrollProvider } from "./hooks/LenisContext";

export default function App() {
  return (
    <SmoothScrollProvider>
      <Starfield />
      <Nav />
      <main>
        <Hero />
        {/* <GalaxySelect /> */}
        <ExperienceGalaxy />
        <Projects />
        <About />
        <Contact />
      </main>
      <ProjectDetail />
      <ExperienceDetail />
    </SmoothScrollProvider>
  );
}
