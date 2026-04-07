"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, Cloud, Heart, Shield, Lightbulb, Users } from 'lucide-react';

// --- REUSABLE ANIMATION VARIANTS ---
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
};

const slideUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } }
};

const popIn = {
  hidden: { opacity: 0, scale: 0.85, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function About() {
  const services = [
    {
      title: "Software Development",
      icon: <Code2 size={24} className="text-blue-400" />,
      desc: "From sleek web applications to robust enterprise platforms, we design and develop software built to scale through a collaborative and transparent process."
    },
    {
      title: "AI & Machine Learning",
      icon: <BrainCircuit size={24} className="text-blue-400" />,
      desc: "Harnessing AI as a practical tool to drive smarter decisions and automate complexity, whether you're starting your journey or leveling up."
    },
    {
      title: "Cloud Solutions",
      icon: <Cloud size={24} className="text-blue-400" />,
      desc: "Architecting and managing secure cloud infrastructure—from multi-cloud strategies to cost optimization—to keep your business agile."
    }
  ];

  const values = [
    { title: "People First", icon: <Users size={18} />, desc: "Technology is a means, not an end. We build for humans." },
    { title: "Integrity", icon: <Shield size={18} />, desc: "Honest communication, every single step of the way." },
    { title: "Innovation", icon: <Lightbulb size={18} />, desc: "We stay curious and keep pushing boundaries." },
    { title: "Reliability", icon: <Heart size={18} />, desc: "Enterprise-grade quality you can count on." }
  ];

  return (
    <section id="about" className="py-24 bg-[#0A3D62] text-white font-sans border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">

        {/* --- HERO / WELCOME --- */}
        <motion.div
          className="max-w-4xl mb-32"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeIn} className="text-lg font-mono font-bold tracking-[0.6em] text-blue-400 uppercase mb-6">
            About Us
          </motion.h2>
          <motion.h3 variants={slideUp} className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight mb-8">
            Welcome to <span className="text-blue-400">Niwarika.Tech</span>
          </motion.h3>
          <motion.p variants={slideUp} className="text-xl md:text-2xl font-light text-blue-100/70 leading-relaxed italic border-l-4 border-blue-500 pl-8 py-2">
            "We're not just a tech company — we're your growth partner in a digital-first world."
          </motion.p>
          <motion.p variants={fadeIn} className="mt-10 text-lg text-blue-100/50 font-light leading-relaxed max-w-3xl">
            At Niwarika.Tech, we believe that powerful technology should feel approachable, not intimidating.
            Everything we build is guided by one simple idea: technology that works for people.
          </motion.p>
        </motion.div>

        {/* --- WHO WE ARE --- */}
        <motion.div
          className="grid lg:grid-cols-2 gap-16 mb-32 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.div variants={slideUp} className="p-10 bg-white/5 rounded-[2rem] border border-white/10 backdrop-blur-sm">
            <h4 className="text-3xl font-bold tracking-tight mb-6">Who We Are</h4>
            <div className="space-y-6 text-blue-100/60 font-light leading-relaxed">
              <p>
                Niwarika.Tech is an enterprise-level technology company specializing in Software Development, Artificial Intelligence, and Cloud Solutions.
                With a global portfolio, we've grown into a trusted name while maintaining the warmth and hands-on care that defined us from day one.
              </p>
              <p>
                Our team is made up of curious minds and passionate engineers who genuinely love what they do, turning complex challenges into elegant, human-centered solutions.
              </p>
            </div>
          </motion.div>
          <motion.div variants={slideUp} className="text-left lg:pl-10">
            <h4 className="text-[10px] font-mono font-bold tracking-[0.4em] text-blue-400 uppercase mb-6">Why Niwarika.Tech?</h4>
            <p className="text-2xl font-bold tracking-tight mb-6">Because we actually listen.</p>
            <p className="text-blue-100/40 font-light leading-relaxed">
              We take time to understand your business before we write a single line of code. Our enterprise experience means we handle any scale,
              but our people-first culture means you'll always feel like our most important client.
            </p>
          </motion.div>
        </motion.div>

        {/* --- WHAT WE DO (SERVICES) --- */}
        <div className="mb-32">
          <motion.h4
            className="text-center text-4xl font-bold tracking-tighter mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={slideUp}
          >
            What We Do
          </motion.h4>
          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {services.map((service, i) => (
              <motion.div
                key={i}
                variants={popIn}
                whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.05)" }}
                className="p-8 bg-white/[0.02] border border-white/5 rounded-3xl transition-colors cursor-default"
              >
                <div className="mb-6">{service.icon}</div>
                <h5 className="text-xl font-bold mb-4">{service.title}</h5>
                <p className="text-sm text-blue-100/40 leading-relaxed font-light">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* --- OUR VALUES --- */}
        <div className="pt-20 border-t border-white/5">
          <motion.h4
            className="text-center text-lg font-mono font-bold tracking-[0.5em] text-blue-400 uppercase mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeIn}
          >
            OUR VALUES
          </motion.h4>
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {values.map((val, i) => (
              <motion.div
                key={i}
                variants={popIn}
                whileHover={{ y: -6 }}
                className="text-center group cursor-default"
              >
                <div className="mx-auto w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-blue-400 mb-6 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  {val.icon}
                </div>
                <h6 className="text-lg font-bold mb-2">{val.title}</h6>
                <p className="text-xs text-blue-100/30 font-light italic">{val.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}