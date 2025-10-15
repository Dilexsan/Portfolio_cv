import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

// --- DATA ---
const projectData = [
  {
    title: 'Online Shipping System',
    status: 'Finished',
    description: 'A full-stack web app helping truck owners find available jobs based on their location.',
    tags: ['React JS', 'Spring Boot', 'MySQL'],
  },
  {
    title: 'QR-based Attendance',
    status: 'On Going',
    description: 'A comprehensive system with a mobile app for QR scanning and a web app for management.',
    tags: ['Flutter', 'Spring Boot', 'ReactJS'],
  },
  {
    title: 'Smart Garden App',
    status: 'Finished',
    description: 'A social mobile app for gardening enthusiasts to connect and share experiences.',
    tags: ['Flutter', 'Firebase'],
  },
];

const skillsData = {
  Languages: ['C++', 'Python', 'Java', 'JavaScript', 'Dart', 'C#'],
  'Web & Backend': ['ReactJS', 'Spring Boot'],
  Mobile: ['Flutter', 'Firebase'],
  Databases: ['MySQL', 'Mongo DB'],
  'ML Libraries': ['Pandas', 'Numpy', 'Matplotlib', 'Scikit-learn'],
  'Tools & Platforms': ['Git & GitHub', 'VS Code', 'IntelliJ IDEA', 'Android Studio', 'Figma'],
  Methodologies: ['Agile', 'Jira'],
  'Soft Skills': ['Teamwork', 'Problem Solving', 'Communication', 'Leadership'],
};

const achievementsData = [
    {
        title: 'Peradeniya Aces 12-Hour Coding Competition',
        description: 'Participant in 2022 and 2023 editions.',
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
            <Projects projects={projectData} />
            <Skills skills={skillsData} />
            <Achievements achievements={achievementsData} />
            <Education />
            <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}