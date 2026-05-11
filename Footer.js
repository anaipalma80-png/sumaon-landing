'use client';

export default function FinalCTA() {
  return (
    <section className="py-24 px-6 bg-gradient-to-r from-violet-600 via-magenta-600 to-orange-500 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.3),transparent_50%)]"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-5xl font-bold text-white mb-6">Ready to operate with clarity?</h2>
        <p className="text-xl text-white text-opacity-90 mb-12 max-w-2xl mx-auto">Get a 20-minute diagnosis with Ana. No pitch. Just an honest assessment of what your team needs.</p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a href="https://calendly.com/ana-palma/diagnosis" target="_blank" rel="noopener noreferrer" className="btn-primary-lg bg-white text-violet-600 hover:bg-gray-100 font-bold">SCHEDULE WITH ANA</a>
          <a href="#diagnosis" className="btn-primary-lg border-2 border-white text-white hover:bg-white hover:text-violet-600 transition">EXPLORE FREE</a>
        </div>

        <p className="text-white text-opacity-75 mt-8 text-sm">Or explore SUMAON free for 14 days</p>
      </div>
    </section>
  );
}
