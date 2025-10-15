import React, { useState, useEffect } from 'react';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
];

const Header = () => {
  const [activeLink, setActiveLink] = useState('about');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const sections = navLinks.map(link => document.querySelector(link.href));
    let throttleTimeout;
    const handleScroll = () => {
      if (throttleTimeout) return;

      throttleTimeout = setTimeout(() => {
        throttleTimeout = null;
        setIsScrolled(window.scrollY > 50);
        const scrollPosition = window.scrollY + 150;
        let currentSectionId = activeLink;

        for (const section of sections) {
          if (section && scrollPosition >= section.offsetTop) {
            currentSectionId = section.id;
          }
        }
        if (activeLink !== currentSectionId) {
          setActiveLink(currentSectionId);
        }
      }, 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (throttleTimeout) clearTimeout(throttleTimeout);
    };
  }, [activeLink]);

  return (
    // This header is now a single component for all screen sizes
    <header className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-300 ease-in-out ${isScrolled ? 'pt-2 md:pt-4' : 'pt-4 md:pt-6'}`}>
      <nav className="px-3 py-2 bg-slate-900/60 backdrop-blur-xl rounded-full border border-slate-700/50 shadow-lg">
        <ul className="flex items-center space-x-1 md:space-x-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setActiveLink(link.href.substring(1))}
                // **** RESPONSIVE CLASSES ADDED HERE ****
                // On small screens: text-sm, px-3, py-2
                // On medium screens and up (md:): text-lg, px-6, py-3
                className={`relative px-3 py-2 text-sm md:px-6 md:py-3 md:text-lg font-medium rounded-full transition-colors duration-300 ${
                  activeLink === link.href.substring(1)
                    ? 'text-white'
                    : 'text-slate-200 hover:text-white' 
                }`}
              >
                {activeLink === link.href.substring(1) && (
                  <span
                    className="absolute inset-0 bg-indigo-600 rounded-full"
                    style={{ zIndex: -1 }}
                  ></span>
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;