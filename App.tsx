
import React, { useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PhilosophySection from './components/PhilosophySection';
import ComparisonSection from './components/ComparisonSection';
import ProgressUpdates from './components/ProgressUpdates';
import ProjectGrid from './components/ProjectGrid';
import Services from './components/Services';
import SoftwareAndCTA from './components/SoftwareAndCTA';
import Footer from './components/Footer';
import CounterSection from './components/CounterSection';

const App: React.FC = () => {
  useEffect(() => {
    const observerOptions = {
      root: null,
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-black">
      <CustomCursor />
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Stats with Counter Effect */}
        <CounterSection />

        {/* Philosophy Section */}
        <PhilosophySection />

        {/* Detailed Work Showcase (Integrated into ProjectGrid) */}
        <ProjectGrid />

        {/* Comparison Section */}
        <ComparisonSection />

        {/* Step-by-Step Project Workflow */}
        <ProgressUpdates />
        
        <Services />

        {/* Software & Trusted Clients Section */}
        <SoftwareAndCTA />

        {/* Partners Section */}
        <section className="py-60 bg-black flex flex-col items-center justify-center text-center px-6">
           <span className="text-[10px] uppercase tracking-[0.6em] font-black text-white/20 mb-12 reveal">International Collaborative Partners</span>
           <div className="flex flex-wrap justify-center gap-12 md:gap-32 opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000 reveal">
              <div className="text-2xl md:text-5xl font-display font-black tracking-tighter interactive">NIKE</div>
              <div className="text-2xl md:text-5xl font-display font-black tracking-tighter interactive">RED BULL</div>
              <div className="text-2xl md:text-5xl font-display font-black tracking-tighter interactive">ADIDAS</div>
              <div className="text-2xl md:text-5xl font-display font-black tracking-tighter interactive">NETFLIX</div>
              <div className="text-2xl md:text-5xl font-display font-black tracking-tighter interactive">PRADA</div>
           </div>
        </section>
      </main>
      
      <Footer />

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .outline-text {
          -webkit-text-fill-color: transparent;
        }
        .reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }
        ::selection {
          background-color: white;
          color: black;
        }
      `}</style>
    </div>
  );
};

export default App;
