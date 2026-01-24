import React from 'react';

const GradientText = ({ children }) => (
  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
    {children}
  </span>
);

const WorkExperience = () => (
  <section id="work-experience" className="mb-28 reveal">
    <h2 className="text-3xl font-bold text-center mb-12 text-white tracking-tighter">
      Work <GradientText>Experience</GradientText>
    </h2>
    <div className="glass-card rounded-lg p-8">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-white">Software Engineering Intern at Paralegal (PVT) LTD.</h3>
        <p className="text-sky-400 font-semibold">Aug 2024 - Feb 2025</p>
      </div>
      <ul className="space-y-3 text-slate-300">
        <li className="flex">
          <span className="text-sky-400 mr-3 mt-1">•</span>
          <span>Developed and deployed a BERT-based NLP model to detect legal case numbers from 25,000+ documents with high accuracy.</span>
        </li>
        <li className="flex">
          <span className="text-sky-400 mr-3 mt-1">•</span>
          <span>Implemented Python-based document processing scripts using pdfplumber to extract structured information from legal PDF documents, supported by research on document analysis models.</span>
        </li>
        <li className="flex">
          <span className="text-sky-400 mr-3 mt-1">•</span>
          <span>Designed automated pipelines to scrape and download parliamentary bills, integrating Typesense to support exact search and text highlighting for an enhanced user experience.</span>
        </li>
        <li className="flex">
          <span className="text-sky-400 mr-3 mt-1">•</span>
          <span>Preprocessed and analyzed large-scale legal datasets, creating visualizations to illustrate case processing durations and trends across categories such as intellectual property and money recovery.</span>
        </li>
      </ul>
      <div className="mt-6 flex flex-wrap gap-2">
        <span className="bg-sky-900/50 text-sky-300 font-semibold px-3 py-1 rounded-full text-sm">Python</span>
        <span className="bg-sky-900/50 text-sky-300 font-semibold px-3 py-1 rounded-full text-sm">BERT</span>
        <span className="bg-sky-900/50 text-sky-300 font-semibold px-3 py-1 rounded-full text-sm">NLP</span>
        <span className="bg-sky-900/50 text-sky-300 font-semibold px-3 py-1 rounded-full text-sm">pdfplumber</span>
        <span className="bg-sky-900/50 text-sky-300 font-semibold px-3 py-1 rounded-full text-sm">Typesense</span>
        <span className="bg-sky-900/50 text-sky-300 font-semibold px-3 py-1 rounded-full text-sm">Data Analysis</span>
      </div>
    </div>
  </section>
);

export default WorkExperience;
