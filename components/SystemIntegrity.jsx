export default function Process() {
  const steps = [
    { num: "01", title: "Data Collection", desc: "Gathering raw datasets for analysis." },
    { num: "02", title: "Model Training", desc: "Fine-tuning LLMs and ML algorithms." },
    { num: "03", title: "Deployment", desc: "Integrating AI into your live systems." }
  ];

  return (
    <section className="py-20 bg-[#0A3D62] text-white border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-16">Our Development Workflow</h2>
        <div className="grid md:grid-cols-3 gap-12 relative">
          {steps.map((step, i) => (
            <div key={i} className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-400 transition-all duration-500">
              <span className="text-5xl font-black text-blue-500/20 absolute top-4 right-4 group-hover:text-blue-400/40 transition-colors">
                {step.num}
              </span>
              <h3 className="text-xl font-bold mb-3 mt-4">{step.title}</h3>
              <p className="text-blue-100/60 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}