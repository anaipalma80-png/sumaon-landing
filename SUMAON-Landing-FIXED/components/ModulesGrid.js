'use client';

export default function ModulesGrid() {
  const modules = [
    { id: 'leaders', title: 'Lead with clarity', description: 'Make better decisions. Build self-managing teams. Delegate with confidence.', color: 'from-violet-500 to-violet-600', icon: '💡' },
    { id: 'sales', title: 'Close bigger deals', description: 'Learn SPOTT methodology. Practice with real prospects. AI coaching every day.', color: 'from-orange-500 to-orange-600', icon: '🎯' },
    { id: 'prospecting', title: 'Never chase leads again', description: '40–50 qualified leads auto-generated weekly. Smart scoring. Ready to close.', color: 'from-blue-500 to-blue-600', icon: '🌊' },
    { id: 'team', title: 'Operate with rhythm', description: '1:1s with structure. Live observations. Continuous improvement built-in.', color: 'from-magenta-500 to-magenta-600', icon: '👥' },
    { id: 'hr', title: 'Hire & keep the best', description: 'Find talent faster. Smart onboarding. Deliberate development. Reduce churn.', color: 'from-emerald-500 to-emerald-600', icon: '🚀' },
  ];

  return (
    <section id="modules" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-4">Choose your entry point</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">SUMAON es modular. Comienza donde tu dolor es mayor. Acceso a todos los módulos incluido.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {modules.map((module) => (
            <div key={module.id} className="bg-white rounded-2xl p-8 border border-gray-100 card-hover group overflow-hidden relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${module.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

              <div className="relative z-10">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${module.color} text-white text-xl mb-4 group-hover:scale-110 transition-transform`}>{module.icon}</div>
                <h3 className="text-xl font-bold text-black mb-3">{module.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{module.description}</p>
                <a href="#" className="inline-flex items-center gap-2 text-violet-600 font-semibold text-sm hover:text-orange-600 transition">
                  Learn more
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
