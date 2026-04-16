import "./styles/main.scss";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Services from "./components/Services";
import About from "./components/About";
import Impact from "./components/Impact";
import Process from "./components/Process";
import Stories from "./components/Stories";
import News from "./components/News";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustedBy />
      <About />
      <Impact />
      <Services />
      <Process />
      <Stories />
      <News />
      <Contact />
      <Footer />
    </>
  );
}

export default App;