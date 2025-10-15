import React from 'react';

const GradientText = ({ children }) => (
  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
    {children}
  </span>
);

const Projects = ({ projects }) => (
  <section id="projects" className="mb-28 reveal">
    <h2 className="text-3xl font-bold text-center mb-12 text-white tracking-tighter">
      Featured <GradientText>Projects</GradientText>
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project, index) => (
        <div key={index} className="glass-card rounded-lg overflow-hidden transition-all duration-300 hover:border-sky-400/50 hover:shadow-2xl hover:shadow-sky-500/10">
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold text-white">{project.title}</h3>
              <span className={`status-tag ${project.status === 'Finished' ? 'status-finished' : 'status-ongoing'}`}>
                {project.status}
              </span>
            </div>
            <p className="text-slate-400 mb-4 text-sm">{project.description}</p>
            <div className="flex flex-wrap gap-2 text-xs">
              {project.tags.map((tag, i) => (
                <span key={i} className="bg-sky-900/50 text-sky-300 font-semibold px-2.5 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;