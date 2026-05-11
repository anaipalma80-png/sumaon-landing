'use client';

export default function HowItWorks() {
  const steps = [
    { number: '01', title: 'Capture', subtitle: 'Data on operations, conversations, decisions', description: 'Toda llamada, reunión, decisión y outcome es registrado y almacenado en un solo lugar.', icon: '📊' },
    { number: '02', title: 'Analyze', subtitle: 'AI detects patterns, risks, and opportunities', description: 'Claude Opus + Mistral analizan comportamiento, predicen outcomes, sugieren mejoras.', icon: '🔍' },
    { number: '03', title: 'Guide', subtitle: 'Coaching, frameworks, and next steps', description: 'Coaches guían ejecución diaria. Análisis SPOTT en cada llamada de ventas.', icon: '🎯' },
  ];

  return (
    <section id="how-it-works" className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-4">How SUMAON Works</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Un proceso simple pero poderoso que transforma cómo tu equipo opera.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              {idx < steps.length - 1 && (
                <div className="hidden md:flex absolute top-16 -right-6 transform translate-x-full">
                  <svg className="w-6 h-6 text-violet-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              )}

              <div className="bg-white rounded-xl p-8 premium-border card-hover">
                <div className="text-5xl font-bold text-gradient-violet mb-4">{step.number}</div>
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-2xl font-bold text-black mb-2">{step.title}</h3>
                <p className="text-sm text-violet-600 font-semibold mb-4 uppercase">{step.subtitle}</p>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
