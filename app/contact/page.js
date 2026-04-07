import Navbar from "../../components/Navbar";
import Contact from "../../components/Contact";
import Footer from "../../components/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0A3D62]">
      <Navbar />
      
      {/* The new Contact section */}
      <Contact />
      
      {/* We skip the CTA here since the page itself is the Call to Action */}
      
      <Footer />
    </main>
  );
}