"use client";
import Link from 'next/link'; // 👈 Important: Must import Link

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0A3D62]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold tracking-tighter text-white">
          NIWARIKA
        </Link>
        
        <div className="hidden md:flex gap-8 text-sm font-medium text-white/70">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          
          {/* Change this to your services page route */}
          <Link href="/services" className="hover:text-white transition-colors">Services</Link>
          {/* Inside your Navbar links array or mapping */}
          <Link href="/projects" className="hover:text-blue-400 transition-colors">
          Projects
          </Link>
          <Link href="/about" className="hover:text-white transition-colors">About</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
        </div>
      </div>
    </nav>
  );
}