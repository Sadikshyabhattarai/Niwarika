export default function AboutStats() {
    return (
      <section className="py-20 bg-[#0A3D62]">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Accuracy Rate", val: "99.2%" },
            { label: "Data Processed", val: "500GB+" },
            { label: "Models Built", val: "40+" },
            { label: "Clients", val: "12+" }
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-4xl font-black text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.val}
              </div>
              <div className="text-blue-400 text-xs uppercase tracking-widest font-bold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }