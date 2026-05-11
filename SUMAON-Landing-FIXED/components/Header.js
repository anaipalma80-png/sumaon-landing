'use client';

import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-600 to-magenta-600 flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <span className="text-xl font-bold text-black hidden sm:inline">SUMAON</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#modules" className="text-sm font-medium text-gray-600 hover:text-violet-600 transition">Módulos</a>
          <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-violet-600 transition">Cómo funciona</a>
          <a href="#stats" className="text-sm font-medium text-gray-600 hover:text-violet-600 transition">Resultados</a>
          <a href="#diagnosis" className="text-sm font-medium text-gray-600 hover:text-violet-600 transition">Diagnóstico</a>
        </nav>

        <div className="flex items-center gap-4">
          <a href="#diagnosis" className="btn-primary hidden sm:inline-block">GET YOUR DIAGNOSIS</a>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <nav className="px-6 py-4 flex flex-col gap-4">
            <a href="#modules" className="text-sm font-medium text-gray-600">Módulos</a>
            <a href="#how-it-works" className="text-sm font-medium text-gray-600">Cómo funciona</a>
            <a href="#diagnosis" className="btn-primary block text-center">GET YOUR DIAGNOSIS</a>
          </nav>
        </div>
      )}
    </header>
  );
}
