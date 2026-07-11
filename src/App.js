import Header from "./components/Header";
import AboutMe from "./components/AboutMe";
import Metrics from "./components/Metrics";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import useReveal from "./hooks/useReveal";

function App() {
  useReveal();
  return (
    <>
      <Header />
      <AboutMe />
      <Metrics />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Contact />
    </>
  );
}

export default App;
