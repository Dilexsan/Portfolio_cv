import React from 'react';
// Corrected import statement (no curly braces)
// Make sure you have a folder named 'assets' inside your 'src' folder,
// and your image file 'profile.jpg' is inside it.
import profile from '../assets/profile.jpg';

const GradientText = ({ children }) => (
  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
    {children}
  </span>
);

const Hero = () => (
  <section id="about" className="flex flex-col-reverse md:grid md:grid-cols-3 gap-8 items-center mb-28">
    <div className="md:col-span-2 text-center md:text-left">
      <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tighter">
        Computer Engineering <GradientText>Undergraduate</GradientText>
      </h1>
      <p className="max-w-2xl text-lg text-slate-400 mb-8 mx-auto md:mx-0">
Computer Engineering undergraduate with hands-on experience in Machine Learning, Natural Language Pro-
cessing, and software development. Skilled in building AI-driven backend systems, transformer-based models,
RESTful APIs, and data processing pipelines using Python, FastAPI, and modern ML frameworks.      </p>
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
        <div className="bg-slate-800 rounded-full w-48 h-48 md:w-64 md:h-64 mx-auto flex items-center justify-center border-4 border-slate-700">
            {/* The <img> tag is correctly implemented */}
            <img 
              src={profile} 
              alt="Profile of Louds Dilexsan" 
              className="rounded-full w-full h-full object-cover" 
            />
        </div>
    </div>
  </section>
);

export default Hero;