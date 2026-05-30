import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Philosophy from "@/components/Philosophy";
import Gallery from "@/components/Gallery";
import Stats from "@/components/Stats";
import Schedule from "@/components/Schedule";
import Location from "@/components/Location";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#050505] text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Philosophy />
      <Gallery />
      <Stats />
      <Schedule />
      <Location />
      <CTA />
      <Footer />
    </main>
  );
}