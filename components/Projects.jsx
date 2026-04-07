import React from 'react';

export default function Projects() {
  const projectList = [
    {
      title: "AI Disease Prediction",
      desc: "ML healthcare system using Naive Bayes.",
      tech: "Python / ML"
    },
    {
      title: "Data Analytics Platform",
      desc: "Business insights and visualization tool.",
      tech: "Data Science"
    }
  ];

  return (
    <section className="py-20 px-10 bg-[#0A3D62] text-center text-white">
      <h2 className="text-4xl font-bold mb-12">Featured Projects</h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {projectList.map((p, i) => (
          <div key={i} className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl text-left hover:bg-white/10 transition-all">
            <h3 className="text-2xl font-bold mb-2 text-blue-400">{p.title}</h3>
            <p className="text-blue-100/70 mb-4">{p.desc}</p>
            <span className="text-xs font-mono bg-blue-600/30 px-3 py-1 rounded-full text-blue-300">
              {p.tech}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}