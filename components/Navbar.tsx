
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      aria-label="Main Navigation"
      className={`fixed top-0 left-0 w-full z-[5000] transition-all duration-500 px-6 md:px-12 py-8 flex justify-between items-center ${
        isScrolled ? 'bg-[#050505]/80 backdrop-blur-md py-4 shadow-xl' : ''
      }`}
    >
      <a href="#" className="font-display text-2xl font-black tracking-tighter interactive" aria-label="Shoag Hasan - Home">
        SHOAG HASAN
      </a>
      <div className="flex gap-10 items-center">
        <a href="#projects" className="hidden md:block text-[10px] uppercase tracking-[0.2em] font-black opacity-60 hover:opacity-100 transition-opacity interactive" aria-label="View Projects">Works</a>
        <a href="#services" className="hidden md:block text-[10px] uppercase tracking-[0.2em] font-black opacity-60 hover:opacity-100 transition-opacity interactive" aria-label="View Services">Capabilities</a>
        <a href="#contact" className="hidden md:block text-[10px] uppercase tracking-[0.2em] font-black opacity-60 hover:opacity-100 transition-opacity interactive" aria-label="Contact Shoag Hasan">Inquiry</a>
        <button 
          className="w-10 h-10 flex flex-col justify-center items-end gap-1.5 interactive group" 
          aria-label="Toggle Menu"
          aria-expanded="false"
        >
          <span className="w-8 h-0.5 bg-white transition-all group-hover:w-4"></span>
          <span className="w-4 h-0.5 bg-white transition-all group-hover:w-8"></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
