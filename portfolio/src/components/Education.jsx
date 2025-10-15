import React from 'react';

const GradientText = ({ children }) => (
  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
    {children}
  </span>
);

const Education = () => (
    <section id="education" className="mb-28 reveal glass-card p-10 rounded-lg">
        <h2 className="text-3xl font-bold text-center mb-8 text-white tracking-tighter">
            <GradientText>Education</GradientText>
        </h2>
        <div className="text-center">
            <h3 className="text-2xl font-bold text-white">BSc. Honors in Computer Engineering</h3>
            <p className="text-sky-400 font-semibold text-lg">
                Faculty of Engineering, University of Ruhuna, Sri Lanka
            </p>
            <p className="text-slate-400 mt-1">Current GPA: 2.76</p>
        </div>
    </section>
);

export default Education;