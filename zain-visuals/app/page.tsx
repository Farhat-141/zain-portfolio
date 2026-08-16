import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import CtaBanner from "./components/CtaBanner";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import WhatsappFloat from "./components/WhatsappFloat";

// The homepage is just composition — every section is its own component,
// so you can reorder, remove, or reuse pieces without touching the others.

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Services />
        <CtaBanner />
        <Faq />
      </main>
      <Footer />
      <WhatsappFloat />
    </>
  );
}
