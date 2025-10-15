import React from 'react';

const Header = () => (
  <header className="bg-slate-900/80 backdrop-blur-lg sticky top-0 z-50 border-b border-slate-700/50">
    <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <a href="#" className="text-2xl font-bold text-white tracking-tight">
          Louds Dilexsan
        </a>
        <div className="hidden md:flex md:items-center md:space-x-8 text-base font-medium">
          <a href="#projects" className="text-slate-300 hover:text-white transition">Projects</a>
          <a href="#skills" className="text-slate-300 hover:text-white transition">Skills</a>
          <a href="#achievements" className="text-slate-300 hover:text-white transition">Achievements</a>
          <a href="#education" className="text-slate-300 hover:text-white transition">Education</a>
          <a href="#contact" className="text-slate-300 hover:text-white transition">Contact</a>
        </div>
      </div>
    </nav>
  </header>
);

export default Header;