import React from 'react';

const GradientText = ({ children }) => (
  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
    {children}
  </span>
);

const References = () => (
  <section id="references" className="mb-28 reveal">
    <h2 className="text-3xl font-bold text-center mb-12 text-white tracking-tighter">
      <GradientText>References</GradientText>
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Reference 1 */}
      <div className="glass-card rounded-lg p-8">
        <h3 className="text-xl font-bold text-white mb-2">Ms. Yugani Gamlath</h3>
        <p className="text-sky-400 font-semibold mb-4">Lecturer</p>
        <p className="text-slate-300 mb-4">
          Department of Electrical and Information Engineering,<br />
          Faculty of Engineering, University of Ruhuna
        </p>
        <div className="space-y-2">
          <p className="text-slate-300">
            <span className="text-sky-400 font-semibold">Email:</span> yugani@eie.ruh.ac.lk
          </p>
          <p className="text-slate-300">
            <span className="text-sky-400 font-semibold">Phone:</span> +94703970341
          </p>
        </div>
      </div>

      {/* Reference 2 */}
      <div className="glass-card rounded-lg p-8">
        <h3 className="text-xl font-bold text-white mb-2">Elijah Hoole</h3>
        <p className="text-sky-400 font-semibold mb-4">CEO, Paralegal Pvt Ltd</p>
        <p className="text-slate-300 mb-6">Jaffna</p>
        <div className="space-y-2">
          <p className="text-slate-300">
            <span className="text-sky-400 font-semibold">Email:</span> elihoole@gmail.com
          </p>
          <p className="text-slate-300">
            <span className="text-sky-400 font-semibold">Phone:</span> +94765402288
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default References;
