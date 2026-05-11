'use client';

export default function HeroSection() {
  return (
    <section className="pt-32 pb-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-8">
          <div className="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full border border-violet-200 bg-violet-50">
            <span className="text-xs font-semibold text-violet-600 uppercase">AI-Powered Operations</span>
          </div>

          <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
            <span className="text-black">El Sistema</span>
            <br />
            <span className="text-black">Operativo para</span>
            <br />
            <span className="text-gradient-violet">Líderes PYME</span>
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
            Inteligencia operacional que transforma datos en decisiones. Gestiona ventas, equipo y crecimiento desde una sola plataforma.
          </p>

          <p className="text-base text-gray-500 leading-relaxed max-w-lg">
            Nacido de THE PIVOT coaching program. Ahora permanente, escalable y accesible para PYMEs en LATAM.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href="#diagnosis" className="btn-primary-lg btn-primary text-center">GET YOUR DIAGNOSIS</a>
            <a href="#how-it-works" className="btn-secondary-lg btn-secondary text-center flex items-center justify-center gap-2">
              SEE HOW IT WORKS
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative w-full h-96 bg-gradient-to-br from-violet-100 to-magenta-100 rounded-2xl flex items-center justify-center premium-shadow">
            <div className="text-center">
              <svg className="w-24 h-24 text-violet-600 mx-auto mb-4 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <p className="text-gray-600 font-medium">Dashboard de operaciones</p>
              <p className="text-gray-400 text-sm mt-2">Visualización real (próximamente)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
