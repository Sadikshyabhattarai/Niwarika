"use client";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");

  const sendData = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setResponseMsg("Message sent to NIWARIKA successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setResponseMsg("Error: Could not connect to backend.");
      }
    } catch (err) {
      setResponseMsg("Server is offline. Start the FastAPI backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-[#0A3D62] text-white flex flex-col items-center justify-center min-h-[60vh]">
      <div className="max-w-xl w-full mx-auto px-6 bg-white/5 p-10 rounded-3xl border border-white/10 shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-400">Get in Touch</h2>
        
        <form onSubmit={sendData} className="space-y-6">
          <div className="flex flex-col">
            <label className="text-sm mb-2 text-blue-100/60">Full Name</label>
            <input 
              type="text" placeholder="Enter your name" required
              className="w-full p-4 bg-white/10 rounded-xl outline-none border border-white/5 focus:border-blue-500 transition-all"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm mb-2 text-blue-100/60">Email Address</label>
            <input 
              type="email" placeholder="email@example.com" required
              className="w-full p-4 bg-white/10 rounded-xl outline-none border border-white/5 focus:border-blue-500 transition-all"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm mb-2 text-blue-100/60">Your Message</label>
            <textarea 
              placeholder="How can NIWARIKA help you?" rows="4" required
              className="w-full p-4 bg-white/10 rounded-xl outline-none border border-white/5 focus:border-blue-500 transition-all"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-blue-600 rounded-xl font-bold hover:bg-blue-500 transition-all disabled:opacity-50 shadow-lg shadow-blue-900/20"
          >
            {loading ? "Processing..." : "Send Message"}
          </button>
          
          {responseMsg && (
            <p className="mt-4 text-center text-blue-300 font-mono text-sm animate-pulse">
              {responseMsg}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}