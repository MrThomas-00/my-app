import Portfolio from "@/components/Portfolio";
import About from "@/components/About";
import Hero from "@/components/Hero";
import RevealSection from "@/components/RevealSection";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export const metadata = {
  title: "خانه",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <RevealSection />
      <Services />
      <Portfolio />
      <About />
      <Footer />
    </main>
  );
}
