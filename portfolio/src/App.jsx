import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WorkExperience from './components/WorkExperience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Education from './components/Education';
import References from './components/References';
import Contact from './components/Contact';
import Footer from './components/Footer';

// --- DATA ---
const projectData = [
  {
    title: 'Intelligent Multimodal Interaction System',
    status: 'Finished',
    description: 'A hands-free computing experience integrating emotion recognition, gesture control, and voice commands.',
    tags: ['Python', 'Scikit-learn', 'Machine Learning'],
  },
  {
    title: 'RAG PDF Question Answering System',
    status: 'Finished',
    description: 'A Retrieval-Augmented Generation system for context-aware querying of uploaded PDF documents.',
    tags: ['LangChain', 'Transformers', 'FastAPI', 'ChromaDB'],
  },
  {
    title: 'YouTube Comment Analyser',
    status: 'Finished',
    description: 'An NLP-driven tool that scrapes and analyzes YouTube comments to provide sentiment summaries and creator insights.',
    tags: ['Python', 'Transformers', 'NLP', 'API Development'],
  },
  {
    title: 'Receipt Analysing Mobile App',
    status: 'Finished',
    description: 'A financial tracking app that uses OCR/extraction to log expenses from receipts and visualize spending trends.',
    tags: ['React', 'Express.js', 'FastAPI', 'PostgreSQL'],
  },
  {
    title: 'Inventory Management System',
    status: 'Finished',
    description: 'A real-time stock tracking solution with automated alerts for expiration dates and supply levels.',
    tags: ['React', 'Express.js', 'PostgreSQL'],
  },
  {
    title: 'File Navigation Node Package',
    status: 'Finished',
    description: 'A terminal-based file browser featuring a command palette and real-time filtering for CLI efficiency.',
    tags: ['Node.js', 'Blessed', 'CLI'],
  }
];

const skillsData = {
  Languages: ['C++', 'Python', 'C#', 'Java', 'Matlab', 'JavaScript'],
  'AI Development': ['LangChain', 'Computer Vision', 'Transformers', 'Gemini API', 'RAG', 'YOLO'],
  'Machine Learning': ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
  'Web & Backend': ['React.js', 'Express.js', 'Flask', 'FastAPI', 'Spring Boot'],
  Databases: ['MySQL', 'MongoDB'],
  'Project Management': ['Jira', 'Agile Methodology'],
  'Tools & Platforms': ['Colab', 'Figma'],
  'Soft Skills': ['Teamwork', 'Communication', 'Presentation', 'Leadership', 'Problem Solving', 'Typing (40 WPM)'],
};

const achievementsData = [
    {
        title: 'Paper Accepted, ICARC 2026 ',
        description: '6th International Conference on Advanced Research in Computing.',
    },
    {
        title: 'Soft Skill Development Program',
        description: 'Completed the course offered by the Faculty of Engineering, University of Ruhuna.',
    }
];

// A custom hook for handling the scroll reveal animation
const useScrollReveal = () => {
  useEffect(() => {
    const scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => scrollObserver.observe(el));

    return () => {
      elements.forEach((el) => scrollObserver.unobserve(el));
    };
  }, []);
};

// --- MAIN APP COMPONENT ---
export default function App() {
  useScrollReveal();

  return (
    <>
      <style>{`
          html { scroll-behavior: smooth; }
          section[id] { scroll-margin-top: 100px; }
          body { font-family: "Inter", sans-serif; background-color: #0f172a; }
          .glass-card { background: rgba(30, 41, 59, 0.5); backdrop-filter: blur(10px); border: 1px solid rgba(51, 65, 85, 0.5); }
          .status-tag { display: inline-block; padding: 0.25rem 0.6rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; }
          .status-finished { background-color: rgba(22, 163, 74, 0.2); color: #22c55e; }
          .status-ongoing { background-color: rgba(234, 179, 8, 0.2); color: #eab308; }
          .reveal { position: relative; transform: translateY(100px); opacity: 0; transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
          .reveal.active { transform: translateY(0px); opacity: 1; }
      `}</style>
      
      <div className="bg-slate-900 text-slate-300">
        <Header />
        {/* **** UPDATED: Changed pt-36 to pt-32 to reduce the gap **** */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 pt-32">
            <Hero />
            <WorkExperience />
            <Projects projects={projectData} />
            <Skills skills={skillsData} />
            <Achievements achievements={achievementsData} />
            <Education />
            <References />
            <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}