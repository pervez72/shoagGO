
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32 pb-20 relative overflow-hidden" aria-labelledby="hero-title">
      <div className="relative z-10 max-w-7xl">
        <div className="overflow-hidden mb-4">
          <h2 className="text-[10px] md:text-xs uppercase tracking-[0.5em] font-black text-white/40 animate-[slideUp_1s_ease_0.2s_both]">
            International Video Editor & Post-Production Expert — Studio 2024
          </h2>
        </div>
        
        <h1 id="hero-title" className="text-[12vw] md:text-[10vw] leading-[0.9] font-display font-black tracking-tighter mb-12">
          <span className="block animate-[slideUp_1s_ease_0.4s_both]">CRAFTING</span>
          <span className="block animate-[slideUp_1s_ease_0.6s_both] italic outline-text text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.3)]">CINEMATIC</span>
          <span className="block animate-[slideUp_1s_ease_0.8s_both]">RHYTHMS</span>
        </h1>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mt-12 animate-[fadeIn_1s_ease_1s_both]">
          <div className="max-w-2xl">
            <p className="text-xl md:text-2xl text-white/60 leading-relaxed font-light">
              Shoag Hasan is a multi-disciplinary visual artist and post-production expert specializing in 
              high-fashion commercial narratives and immersive cinematic storytelling. 
              Bridging technical precision with raw emotional impact for global visionaries across Europe, North America, and Asia.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <button 
              className="group relative px-10 py-5 border border-white/20 rounded-full overflow-hidden interactive transition-all hover:border-white"
              aria-label="Play Showreel"
            >
              <span className="relative z-10 text-[10px] font-black uppercase tracking-[0.3em]">Explore Director's Cut 2024</span>
              <div className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
              <span className="absolute inset-0 z-20 flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[10px] font-black uppercase tracking-[0.3em]">Launch Experience</span>
            </button>
          </div>
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute top-1/2 -right-[10%] w-[60vw] h-[60vw] bg-white/[0.015] rounded-full blur-[150px] pointer-events-none"></div>
    </section>
  );
};

export default Hero;
