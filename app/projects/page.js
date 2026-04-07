"use client";
import React from 'react';
import Navbar from '@/components/Navbar';
import { CheckCircle2, MessageSquare, Landmark, ShieldCheck } from 'lucide-react';

export default function ProjectsPage() {
  const projects = [
    {
      title: "National Fundraising Infrastructure",
      client: "RSP Nepal",
      category: "Fintech & Social Impact",
      icon: <Landmark className="text-blue-400" size={32} />,
      description: "Architected a high-concurrency donation system designed to handle national-level fundraising with real-time payment verification and bank-grade security.",
      outcomes: [
        "Seamless integration of major national payment gateways",
        "Automated digital receipt and record-keeping system",
        "Secure administrative portal for real-time audit trails",
        "Engineered for high-traffic stability during peak campaigns"
      ]
    },
    {
      title: "RSP Intelligent Chatbot",
      client: "RSP Nepal",
      category: "AI & Automation",
      icon: <MessageSquare className="text-blue-400" size={32} />,
      description: "Developed an automated AI assistant to streamline citizen inquiries, provide party information, and manage support requests around the clock.",
      outcomes: [
        "Sophisticated natural language processing for citizen support",
        "Automated responses to policy and manifesto inquiries",
        "Integrated inquiry routing and lead management",
        "Enhanced digital engagement through the party's web portal"
      ]
    }
  ];

  return (
    <main className="bg-[#0A3D62] min-h-screen text-white">
      <Navbar />
      
      <div className="pt-40 max-w-7xl mx-auto px-6 pb-32">
        <header className="mb-20 max-w-3xl">
          <h2 className="text-lg font-mono font-bold tracking-[0.5em] text-blue-400 uppercase mb-4">Our Projects</h2>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9]">
            Impact <span className="text-blue-400 italic">Driven.</span>
          </h1>
          <p className="mt-8 text-xl text-blue-100/40 font-light leading-relaxed">
            Delivering specialized digital solutions built to solve complex organizational 
            challenges and drive large-scale social impact.
          </p>
        </header>

        <div className="grid gap-10">
          {projects.map((project, i) => (
            <div key={i} className="bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-8 md:p-12 transition-all duration-500">
              <div className="flex flex-col lg:flex-row gap-12">
                
                {/* Left Side: Overview */}
                <div className="lg:w-1/2 flex flex-col justify-center">
                  <div className="mb-8 flex items-center gap-5">
                    <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                      {project.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-blue-400 uppercase tracking-widest font-bold">{project.category}</p>
                      <h3 className="text-3xl font-bold mt-1 tracking-tight">{project.title}</h3>
                    </div>
                  </div>
                  
                  <p className="text-blue-100/60 text-lg font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Right Side: Key Outcomes */}
                <div className="lg:w-1/2 bg-[#082d49] rounded-3xl p-8 border border-white/5 flex flex-col justify-center">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400/60 mb-8 flex items-center gap-2">
                    <ShieldCheck size={16} /> Key Outcomes
                  </h4>
                  <ul className="space-y-5">
                    {project.outcomes.map((item, idx) => (
                      <li key={idx} className="flex gap-4 text-sm md:text-base text-blue-100/50 leading-relaxed font-light">
                        <CheckCircle2 size={20} className="text-blue-500 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}