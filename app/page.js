import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-[#0A3D62] min-h-screen">
      {/* 1. The Navigation Bar */}
      <Navbar />

      {/* 2. Main Content Wrapper */}
      <div className="pt-20"> 
        {/* The pt-20 ensures the Navbar doesn't hide the top of your Hero */}
        
        <Hero />
        
        {/* Your new clean About section with the updated "Values" content */}
        <About />
        
        <Services />
        
        <Contact />
      </div>
    </main>
  );
}