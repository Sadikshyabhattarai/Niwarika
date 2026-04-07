import Link from "next/link"; // 1. Import the Link component

export default function CTA() {
  return (
    <section className="py-24 text-center bg-[#0A3D62] text-white border-t border-white/5">
      <h2 className="text-4xl font-bold mb-6">
        Let's Build Something Amazing
      </h2>

      {/* 2. Wrap the button in a Link component pointing to /contact */}
      <Link href="/contact">
        <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
          Contact Us
        </button>
      </Link>
    </section>
  );
}