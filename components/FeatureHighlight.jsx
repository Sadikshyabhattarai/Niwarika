export default function FeatureHighlight() {
    return (
      <section className="py-24 bg-[#0A3D62] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-4xl font-extrabold text-white mb-6">
              Real-time <span className="text-blue-400 underline decoration-white/20">Intelligence</span>
            </h2>
            <p className="text-blue-100/70 text-lg leading-relaxed mb-8">
              NIWARIKA specializes in low-latency AI solutions. Whether it's 
              sentiment analysis for customer support or object detection for 
              security, our systems respond in milliseconds.
            </p>
            <button className="text-white font-bold border-b-2 border-blue-500 pb-1 hover:text-blue-400 transition-all">
              View Technical Documentation →
            </button>
          </div>
          
          {/* Animated Tech Card */}
          <div className="flex-1 relative">
            <div className="w-full h-64 bg-gradient-to-br from-blue-600 to-indigo-900 rounded-3xl rotate-3 absolute inset-0 opacity-20 blur-2xl"></div>
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl animate-pulse">
               <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
               </div>
               <code className="text-blue-300 text-sm">
                  const niwarika = new AI_Agent(); <br/>
                  niwarika.analyze(rawData); <br/>
                  <span className="text-green-400">// Output: Success 99.9%</span>
               </code>
            </div>
          </div>
        </div>
      </section>
    );
  }