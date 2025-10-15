import React from 'react';

const GradientText = ({ children }) => (
  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
    {children}
  </span>
);

const Skills = ({ skills }) => (
  <section id="skills" className="mb-28 reveal">
    <h2 className="text-3xl font-bold text-center mb-12 text-white tracking-tighter">
      Technical <GradientText>Skills</GradientText>
    </h2>
    <div className="max-w-4xl mx-auto glass-card p-8 rounded-lg">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {Object.entries(skills).map(([category, skillList]) => (
          <div key={category}>
            <h4 className="font-bold text-lg mb-2 text-white">{category}</h4>
            <ul className="space-y-1 text-slate-400">
              {skillList.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;