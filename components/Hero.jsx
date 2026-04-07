"use client"; // Required for animations
import Link from "next/link";
import { motion } from "framer-motion"; // Import motion

export default function Hero() {
  return (
    <section
      className="relative h-screen flex flex-col justify-center items-center text-center text-white overflow-hidden bg-[#0A3D62]"
    >
      {/* 1. Background Image with subtle Parallax effect */}
      <div 
        className="absolute inset-0 z-0 scale-110"
        style={{
          backgroundImage: "url('/hero.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.4
        }}
      ></div>

      {/* 2. Linear-style Grid Overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), 
                            linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      {/* 3. Glowing "Aura" Graphics */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[150px]"></div>

      <div className="absolute inset-0 bg-gradient-to-b from-[#0A3D62]/20 via-[#0A3D62]/60 to-[#0A3D62]"></div>

      <div className="relative z-10 px-6 max-w-5xl">
        {/* Animated Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-[1.1]"
        >
          Innovating the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">Future</span> of Technology
        </motion.h1>

        {/* Animated Paragraph */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-blue-100/80 leading-relaxed font-light"
        >
          NIWARIKA leverages cutting-edge AI and Data Science to build 
          intelligent systems for the modern world.
        </motion.p>

        {/* Animated Buttons */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-12 flex flex-col sm:flex-row gap-5 justify-center"
        >
          <Link href="#ai-solutions">
            <button className="relative group px-10 py-4 bg-blue-600 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_35px_rgba(37,99,235,0.6)] w-full sm:w-auto overflow-hidden">
              <span className="relative z-10">Explore AI Solutions</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
          </Link>

          <Link href="/about">
            <button className="px-10 py-4 border border-white/20 hover:border-white/50 bg-white/5 hover:bg-white/10 rounded-xl font-bold transition-all backdrop-blur-md w-full sm:w-auto">
              Our Story
            </button>
          </Link>
        </motion.div>
      </div>
      
      {/* 4. Elegant Scroll Indicator Graphic */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-blue-400 to-transparent"></div>
      </motion.div>
    </section>
  );
}