
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-black pt-40 pb-16 px-6 md:px-12 relative overflow-hidden" aria-label="Footer and Contact">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between gap-20 mb-40">
          <div className="max-w-3xl">
            <h2 className="text-[10px] uppercase tracking-[0.5em] font-black text-white/30 mb-12 reveal">Inquiries & Commissions</h2>
            <div className="text-6xl md:text-[9vw] font-display font-black tracking-tighter leading-[0.8] mb-12 reveal">
              LET'S <span className="italic outline-text text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.4)]">SYNC</span> MOTIONS.
            </div>
            <a 
              href="mailto:shoag.hasan@international.com" 
              className="text-3xl md:text-6xl font-light hover:text-white/40 transition-colors border-b border-white/10 pb-4 interactive inline-block reveal"
              aria-label="Send email to Shoag Hasan"
            >
              shoag.hasan@works.com
            </a>
          </div>
          
          <div className="flex flex-col justify-end gap-16 reveal">
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-widest font-black text-white/30">Connect Internally</h4>
              <div className="flex flex-col gap-3">
                <a href="#" className="text-xl font-medium hover:translate-x-2 transition-transform interactive" aria-label="Follow on Instagram">Instagram</a>
                <a href="#" className="text-xl font-medium hover:translate-x-2 transition-transform interactive" aria-label="Watch on Vimeo">Vimeo</a>
                <a href="#" className="text-xl font-medium hover:translate-x-2 transition-transform interactive" aria-label="View LinkedIn Profile">LinkedIn</a>
                <a href="#" className="text-xl font-medium hover:translate-x-2 transition-transform interactive" aria-label="View Behance Portfolio">Behance</a>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-[10px] uppercase tracking-widest font-black text-white/30">Current Location</h4>
              <div className="flex flex-col gap-1 text-sm font-bold opacity-30">
                <span>London, United Kingdom</span>
                <span>Available Worldwide</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-16 border-t border-white/05 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="font-display font-black text-2xl tracking-tighter opacity-20">SHOAG HASAN &copy;</div>
          <p className="text-[10px] uppercase tracking-[0.4em] font-black text-white/20 text-center md:text-left">
            Crafting Digital Artifacts / 2024 Global Portfolio
          </p>
          <button 
            className="text-[10px] uppercase tracking-[0.3em] font-black text-white/30 hover:text-white transition-all interactive"
            aria-label="Scroll back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top [^]
          </button>
        </div>
      </div>

      {/* Background Large Text Decorative */}
      <div className="absolute -bottom-[5%] -left-[5%] text-[30vw] font-display font-black text-white/[0.01] leading-none pointer-events-none select-none">
        HASAN
      </div>
    </footer>
  );
};

export default Footer;
