import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Service from "./components/Service";
import About from "./components/About";
import WhyChooseMe from "./components/WhyChooseMe";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
// import Contact from "./components/Contact";
import FloatingButtons from "./components/FloatingButtons";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Service />
        <About />
        <WhyChooseMe />
        <Gallery />
        <Reviews />
        {/* <ServiceAreas /> */}
        {/* <Contact /> */}
      </main>

      <Footer />

      <FloatingButtons />
    </>
  );
}

export default App;
