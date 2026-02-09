
import React from 'react';

const ComparisonSection: React.FC = () => {
  const arsacrePoints = [
    "Experienced, understands fast with brief info",
    "No compromise on quality",
    "What's shown is what's delivered",
    "Streamlined process, one-man-powerhouse, handles complexities",
    "Faster conversation, priority attention",
    "Custom video, created from scratch",
    "Highly cost effective, top quality result"
  ];

  const othersPoints = [
    "Inconsistent outsourced talent, poor understanding of requirements",
    "Willing to compromise quality for quick results",
    "Never the same as shown, due to inconsistent outsource",
    "Chaotic process & rushed mediocre results",
    "Multiple individuals involved, conversation delays",
    "Templates based project",
    "Cost heavy, low quality graphics"
  ];

  const emojis = ['😘', '🥰', '😍', '💖', '✨', '🔥'];

  return (
    <section className="py-40 px-6 md:px-12 bg-black overflow-hidden relative min-h-screen flex items-center">
      {/* 3D Quote Icon Top Left */}
      <div className="absolute top-20 left-20 w-32 h-32 opacity-20 rotate-[-15deg] hidden lg:block reveal">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-[#8b4513]">
          <path d="M20,60 C20,40 30,30 50,30 L50,45 C40,45 35,50 35,60 L50,60 L50,85 L20,85 Z M60,60 C60,40 70,30 90,30 L90,45 C80,45 75,50 75,60 L90,60 L90,85 L60,85 Z" />
        </svg>
      </div>

      <div className="max-w-screen-2xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-20">
        
        {/* Left Side: Headline */}
        <div className="flex-1 z-10">
          <div className="reveal">
            <h2 className="text-5xl md:text-8xl font-display font-black leading-[0.85] tracking-tighter mb-8 text-white">
              Shoag does <br />
              what others <br />
              overlook.
            </h2>
            <p className="text-xs md:text-sm font-black uppercase tracking-[0.3em] text-white/40 mb-12 max-w-sm leading-relaxed">
              WHILE OTHERS SETTLE FOR SHORTCUTS, <br />
              I GO DEEPER TO CREATE WORK WITH REAL IMPACT.
            </p>
            <button className="px-10 py-5 bg-white text-black rounded-full text-[10px] font-black uppercase tracking-[0.3em] interactive hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              Behind The Scenes
            </button>
          </div>
        </div>

        {/* Right Side: Comparison Card */}
        <div className="flex-1 relative group">
          {/* Floating Emojis */}
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-40 h-80 pointer-events-none hidden md:block">
            {emojis.map((emoji, i) => (
              <div 
                key={i} 
                className="absolute text-3xl animate-emoji-float opacity-0"
                style={{ 
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${i * 1.5}s`
                }}
              >
                {emoji}
              </div>
            ))}
          </div>

          <div className="bg-[#0c0c0c] border border-white/5 rounded-[40px] p-8 md:p-12 shadow-[0_50px_100px_rgba(0,0,0,0.8)] reveal relative overflow-hidden">
            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
              {/* Shoag Column */}
              <div className="space-y-6">
                <h3 className="text-xl font-black text-white mb-8">Shoag Hasan</h3>
                {arsacrePoints.map((point, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="mt-1 w-5 h-5 rounded-full border border-[#22c55e]/20 flex items-center justify-center bg-[#22c55e]/10">
                      <svg className="w-3 h-3 text-[#22c55e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-[13px] font-medium text-white/70 leading-snug">{point}</p>
                  </div>
                ))}
              </div>

              {/* Others Column */}
              <div className="space-y-6 opacity-40">
                <h3 className="text-xl font-black text-white/50 mb-8">Others</h3>
                {othersPoints.map((point, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="mt-1 w-5 h-5 rounded-full border border-[#ef4444]/20 flex items-center justify-center bg-[#ef4444]/10">
                      <svg className="w-3 h-3 text-[#ef4444]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                    <p className="text-[13px] font-medium text-white/50 leading-snug">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3D Quote Icon Bottom Right */}
      <div className="absolute bottom-20 right-20 w-32 h-32 opacity-20 rotate-[165deg] hidden lg:block reveal">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-[#8b4513]">
          <path d="M20,60 C20,40 30,30 50,30 L50,45 C40,45 35,50 35,60 L50,60 L50,85 L20,85 Z M60,60 C60,40 70,30 90,30 L90,45 C80,45 75,50 75,60 L90,60 L90,85 L60,85 Z" />
        </svg>
      </div>

      <style>{`
        @keyframes emoji-float {
          0% { transform: translate(0, 0) scale(0); opacity: 0; }
          20% { opacity: 1; transform: translate(0, -20px) scale(1.2); }
          80% { opacity: 0.8; }
          100% { transform: translate(40px, -150px) scale(0.5); opacity: 0; }
        }
        .animate-emoji-float {
          animation: emoji-float 5s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default ComparisonSection;
