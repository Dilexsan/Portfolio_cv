import React from 'react';

const GradientText = ({ children }) => (
  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
    {children}
  </span>
);

const Achievements = ({ achievements }) => (
    <section id="achievements" className="mb-28 reveal">
        <h2 className="text-3xl font-bold text-center mb-12 text-white tracking-tighter">
            Achievements & <GradientText>Participations</GradientText>
        </h2>
        <div className="max-w-2xl mx-auto glass-card p-8 rounded-lg">
            <ul className="space-y-4">
                {achievements.map((item, index) => (
                     <li key={index} className="flex items-start">
                        <svg className="w-6 h-6 text-sky-400 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <div>
                            <h4 className="font-bold text-white">{item.title}</h4>
                            <p className="text-slate-400">{item.description}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    </section>
);

export default Achievements;