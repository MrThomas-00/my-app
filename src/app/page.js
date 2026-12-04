import Portfolio from "@/components/Portfolio";
import About from "@/components/AboutSection";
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
<About
  image={
    <video
      src="/AboutVideo.mp4"
      autoPlay
      muted
      playsInline
      loop
      className="h-full w-full object-cover"
    />
  }
/>
      <Footer />
    </main>
  );
}
