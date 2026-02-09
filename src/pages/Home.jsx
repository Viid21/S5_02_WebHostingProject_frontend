import PageTransition from "../components/PageTransition";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Pricing from "../components/Pricing";
import Testimonals from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <PageTransition>
      <main id="inicio">
        <Hero />
        <Services />
        <Pricing />
        <Testimonals/>
        <Contact/>
      </main>
    </PageTransition>
  );
}