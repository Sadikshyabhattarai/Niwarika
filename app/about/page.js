import Navbar from "../../components/Navbar";
import About from "../../components/About";
import AboutStats from "../../components/AboutStats"; // 1. Import it
import CTA from "../../components/CTA";
import Footer from "../../components/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0A3D62]">
      <Navbar />
      <About />
      <AboutStats /> {/* 2. Place it right under the About story */}
      <CTA />
      <Footer />
    </main>
  );
}