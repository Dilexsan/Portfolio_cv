import React from 'react';

const GradientText = ({ children }) => (
  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
    {children}
  </span>
);

const Hero = () => (
  // This layout stacks vertically by default, and becomes a grid on medium screens (md:) and up.
  <section id="about" className="flex flex-col-reverse md:grid md:grid-cols-3 gap-8 items-center mb-28">
    <div className="md:col-span-2 text-center md:text-left">
      <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tighter">
        Computer Engineering <GradientText>Undergraduate</GradientText>
      </h1>
      <p className="max-w-2xl text-lg text-slate-400 mb-8 mx-auto md:mx-0">
        A dedicated and ambitious 3rd-year student specializing in building robust web and mobile applications. I'm actively seeking an internship where I can contribute to meaningful projects and expand my professional experience.
      </p>
      <div className="flex items-center justify-center md:justify-start space-x-4">
         <a href="https://github.com/Dilexsan" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-6 py-3 border border-slate-600 text-base font-medium rounded-md text-white bg-slate-800 hover:bg-slate-700 transition shadow-lg hover:shadow-sky-500/20">
            GitHub
        </a>
        <a href="https://www.linkedin.com/in/louds-dilexsan-741b531ba/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-sky-600 hover:bg-sky-700 transition shadow-lg hover:shadow-sky-500/40">
            LinkedIn
        </a>
      </div>
    </div>
    <div className="mb-8 md:mb-0">
        {/* Responsive sizing for the photo placeholder */}
        <div className="bg-slate-800 rounded-full w-48 h-48 md:w-64 md:h-64 mx-auto flex items-center justify-center border-4 border-slate-700">
            <svg className="w-24 h-24 md:w-32 md:h-32 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
        </div>
    </div>
  </section>
);

export default Hero;