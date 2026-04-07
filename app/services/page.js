import Navbar from "../../components/Navbar";
import Services from "../../components/Services";
// ❌ Process import removed from here
import CTA from "../../components/CTA";
import Footer from "../../components/Footer";

export default function ServicesPage() {
  return (
    <main className="bg-[#0A3D62] min-h-screen">
      <Navbar />
      <div className="pt-20"> {/* Adds space for the fixed Navbar */}
        <Services />
        {/* ❌ <Process /> tag removed from here */}
        <CTA />
      </div>
      <Footer />
    </main>
  );
}