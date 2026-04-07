"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { 
  BrainCircuit, BarChart3, Eye, Cpu, Database, Network, 
  Terminal, Activity, ShieldCheck, Zap, Globe 
} from 'lucide-react';

export default function Services() {
  const services = [
    { title: "Natural Language Processing", desc: "Advanced text analysis and LLM integration.", icon: <BrainCircuit className="w-8 h-8 text-blue-400 group-hover:text-white" /> },
    { title: "Predictive Analytics", desc: "ML models transforming data into future insights.", icon: <BarChart3 className="w-8 h-8 text-blue-400 group-hover:text-white" /> },
    { title: "Computer Vision", desc: "Real-time object detection and recognition systems.", icon: <Eye className="w-8 h-8 text-blue-400 group-hover:text-white" /> },
    { title: "Autonomous Systems", desc: "Self-optimizing AI architectures for complex operations.", icon: <Cpu className="w-8 h-8 text-blue-400 group-hover:text-white" /> },
    { title: "Data Engineering", desc: "Optimizing pipelines for large-scale AI workloads.", icon: <Database className="w-8 h-8 text-blue-400 group-hover:text-white" /> },
    { title: "Deep Learning", desc: "Neural networks for complex pattern recognition.", icon: <Network className="w-8 h-8 text-blue-400 group-hover:text-white" /> }
  ];

  return (
    <section id="ai-solutions" className="py-24 px-6 bg-[#0A3D62] text-white relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`, backgroundSize: '40px 40px' }}>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-4xl md:text-5xl font-light tracking-tighter mb-4 uppercase">
            Our <span className="font-bold text-blue-400">AI Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-blue-400/30 mx-auto mb-20 rounded-full"></div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {services.map((s, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.1 }}
              style={{ willChange: "transform" }}
              className="group p-10 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl hover:bg-white/10 hover:border-blue-400/40 transition-all duration-500 text-left shadow-2xl relative"
            >
              <div className="mb-8 flex items-center justify-center w-16 h-16 bg-white/5 rounded-2xl group-hover:bg-blue-500 transition-all border border-white/10">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-wide">{s.title}</h3>
              <p className="text-blue-100/60 text-sm leading-relaxed font-light">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 py-20 border-t border-white/5">
          <div className="grid lg:grid-cols-2 gap-12 items-center text-left">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 font-mono text-xs shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-3">
                <Terminal size={14} className="text-blue-400" />
                <span className="text-blue-200/40 uppercase tracking-widest font-bold">niwarika_core_v3.sh</span>
              </div>
              <div className="space-y-2">
                <p className="text-blue-400">&gt; BOOTING_NEURAL_LAYERS... [DONE]</p>
                <p className="text-white/30">&gt; CALIBRATING_EDGE_NODES... [LATENCY: 4ms]</p>
                <p className="text-blue-400">&gt; SHIELD_PROTOCOL_ACTIVE: AES-256-GCM</p>
                <p className="text-white/30">&gt; DEPLOYING_AUTONOMOUS_AGENTS...</p>
                <motion.span 
                  animate={{ opacity: [1, 0] }} 
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="inline-block w-2 h-4 bg-blue-500 align-middle"
                />
              </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-6">
              {[
                { label: "Global Infrastructure", icon: <Globe size={18}/>, text: "Distributed AI nodes for high-availability." },
                { label: "Predictive Security", icon: <ShieldCheck size={18}/>, text: "Automated threat detection across all pipelines." },
                { label: "Optimized Compute", icon: <Zap size={18}/>, text: "High-throughput GPU clusters for model inference." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
                  viewport={{ once: true, amount: 0.1 }}
                  style={{ willChange: "transform" }}
                  className="flex items-center gap-6 p-6 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all"
                >
                  <div className="text-blue-400 animate-pulse">{item.icon}</div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200 mb-1">{item.label}</h4>
                    <p className="text-[10px] text-blue-100/40 font-light leading-relaxed">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}