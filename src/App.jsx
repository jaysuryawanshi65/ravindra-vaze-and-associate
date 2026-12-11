import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Network from "./components/Network";
import Events from "./components/Events";
import Redevelopment from "./components/Redevelopment";
import Activities from "./components/Activities";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import TechnicalGuide from "./components/TechnicalGuide";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Network />
        <Events />
        <TechnicalGuide />
        <Redevelopment />
        <Activities />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
