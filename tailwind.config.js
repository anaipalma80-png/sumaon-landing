'use client';

export default function TrustSection() {
  return (
    <section className="py-16 px-6 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-8">Trusted by high-performing teams</p>
        <p className="text-2xl font-bold text-black mb-12">Join 50+ PYMEs in LATAM growing with SUMAON</p>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center justify-items-center">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div key={idx} className="w-24 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-xs font-medium">Logo {idx}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
