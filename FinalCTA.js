'use client';

export default function StatsSection() {
  const stats = [
    { number: '40–50', label: 'leads / week', context: 'Auto-generated with Prospecting OS' },
    { number: '15–20%', label: '↑ in closing rate', context: 'After 8 weeks with Sales OS' },
    { number: '3–5h', label: 'saved / week', context: 'Per manager using all modules' },
    { number: '50+', label: 'PYMEs growing', context: 'Currently using SUMAON' },
  ];

  return (
    <section id="stats" className="py-24 px-6 bg-gradient-to-b from-black to-neutral-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(124,58,237,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(124,58,237,0.1)_1px,transparent_1px)]" style={{ backgroundSize: '60px 60px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Results you can measure</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Real outcomes from PYME teams using SUMAON</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <div className="stat-number mb-2">{stat.number}</div>
              <p className="text-gray-200 font-semibold text-base mb-3">{stat.label}</p>
              <p className="text-gray-400 text-sm leading-relaxed">{stat.context}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-t from-violet-600 to-transparent opacity-10 blur-3xl"></div>
    </section>
  );
}
