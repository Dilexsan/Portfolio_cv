import React, { useState, useEffect } from 'react';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#work-experience', label: 'Work Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#references', label: 'References' },
  { href: '#contact', label: 'Contact' },
];

const Header = () => {
  const [activeLink, setActiveLink] = useState('about');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = navLinks.map(link => document.querySelector(link.href));
      const scrollPosition = window.scrollY + 150;
      for (const section of sections) {
        if (section && scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
          setActiveLink(section.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const handleLinkClick = (link) => {
    setActiveLink(link);
    setIsMenuOpen(false); // Close menu on link click
  };

  return (
    <>
      {/* Desktop Header */}
      <header className={`hidden md:flex fixed top-0 left-0 right-0 z-50 justify-center transition-all duration-300 ease-in-out ${isScrolled ? 'pt-4' : 'pt-6'}`}>
        <nav className="px-5 py-3 bg-slate-900/60 backdrop-blur-xl rounded-full border border-slate-700/50 shadow-lg">
          <ul className="flex items-center space-x-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => handleLinkClick(link.href.substring(1))}
                  className={`relative px-6 py-3 text-lg font-medium rounded-full transition-colors duration-300 ${activeLink === link.href.substring(1) ? 'text-white' : 'text-slate-200 hover:text-white'}`}
                >
                  {activeLink === link.href.substring(1) && <span className="absolute inset-0 bg-indigo-600 rounded-full" style={{ zIndex: -1 }}></span>}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      
      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
              <a href="#" className="text-2xl font-bold text-white tracking-tight">Louds Dilexsan</a>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md text-slate-200 hover:text-white hover:bg-slate-800">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path></svg>
              </button>
          </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden fixed inset-0 z-40 bg-slate-900 bg-opacity-95 backdrop-blur-lg transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <nav className="flex flex-col items-center justify-center h-full">
              <ul className="flex flex-col items-center space-y-8">
                  {navLinks.map((link) => (
                      <li key={link.href}>
                          <a href={link.href} onClick={() => handleLinkClick(link.href.substring(1))} className="text-3xl font-bold text-slate-200 hover:text-white">{link.label}</a>
                      </li>
                  ))}
              </ul>
          </nav>
      </div>
    </>
  );
};

export default Header;