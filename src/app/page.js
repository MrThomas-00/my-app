import Portfolio from "@/components/Portfolio";
import About from "@/components/AboutSection";
import Hero from "@/components/Hero";
import RevealSection from "@/components/RevealSection";
import Services from "@/components/Services";



export const metadata = {
  title: "Siryx | خانه",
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
      src="/videos/AboutVideo.mp4"
      autoPlay
      muted
      playsInline
      loop
      className="h-full w-full object-cover"
    />
  }
/>

    </main>
  );
}
