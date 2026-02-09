
import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Discovery & Briefing',
    description: 'We dive deep into your brand DNA. Understanding the objective, audience, and the emotional core of the project.',
    icon: '🎯'
  },
  {
    number: '02',
    title: 'Creative Direction',
    description: 'Setting the visual tone. This includes reference scouting, moodboards, and establishing the unique rhythm of the edit.',
    icon: '🎨'
  },
  {
    number: '03',
    title: 'Post-Production',
    description: 'The core assembly phase. Cutting, pacing, and 2D/3D motion graphics are integrated to build the narrative.',
    icon: '⚡'
  },
  {
    number: '04',
    title: 'Sound & Color',
    description: 'Cinematic depth is added. Professional color grading and immersive sound design to elevate the sensory experience.',
    icon: '📽️'
  },
  {
    number: '05',
    title: 'Review & Polish',
    description: 'Collaborative refinement. We fine-tune every frame based on your feedback to ensure 100% alignment with the vision.',
    icon: '✨'
  },
  {
    number: '06',
    title: 'Final Delivery',
    description: 'The masterpiece is delivered. High-quality exports tailored for all your platforms, ready to make an impact.',
    icon: '🚀'
  }
];

const ProgressUpdates: React.FC = () => {
  return (
    <section className="relative bg-black py-40 px-6 md:px-12 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto">
        {/* Header */}
        <div className="mb-24 reveal">
          <h2 className="text-xs uppercase tracking-[0.5em] font-black text-white/20 mb-6">Workflow</h2>
          <div className="text-5xl md:text-8xl font-display font-black tracking-tighter leading-[0.85]">
            FROM START <br />
            <span className="italic outline-text text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.4)]">TO DELIVERY</span>
          </div>
        </div>

        {/* Timeline Grid */}
        <div className="relative">
          {/* Vertical Connecting Line */}
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#e6dab4]/50 via-white/5 to-transparent -translate-x-1/2 hidden md:block"></div>

          <div className="space-y-24 md:space-y-0">
            {steps.map((step, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-center gap-12 md:gap-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} reveal`}>
                
                {/* Content Side */}
                <div className={`w-full md:w-[45%] ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                   <div className={`p-8 rounded-[32px] bg-[#0c0c0c] border border-white/5 hover:border-[#e6dab4]/30 transition-all duration-500 group shadow-[0_20px_60px_rgba(0,0,0,0.4)]`}>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#e6dab4] mb-4 block">{step.icon} Step {step.number}</span>
                      <h3 className="text-2xl md:text-3xl font-display font-black text-white mb-4 tracking-tight group-hover:translate-x-2 transition-transform">{step.title}</h3>
                      <p className="text-sm md:text-base text-white/40 leading-relaxed font-medium">
                        {step.description}
                      </p>
                   </div>
                </div>

                {/* Center Indicator */}
                <div className="absolute left-0 md:left-1/2 top-0 md:top-1/2 -translate-y-1/2 md:-translate-x-1/2 z-10">
                  <div className="w-10 h-10 rounded-full bg-black border-2 border-[#e6dab4] flex items-center justify-center shadow-[0_0_20px_rgba(230,218,180,0.3)]">
                    <span className="text-[10px] font-black text-[#e6dab4]">{step.number}</span>
                  </div>
                </div>

                {/* Spacer Side */}
                <div className="hidden md:block w-[45%]"></div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-40 text-center reveal">
          <p className="text-sm text-white/30 font-medium mb-8">Ready to start step 01?</p>
          <button className="px-12 py-5 bg-[#e6dab4] text-black rounded-full text-[10px] font-black uppercase tracking-[0.3em] interactive hover:scale-105 transition-all shadow-[0_20px_40px_rgba(230,218,180,0.15)]">
            Initiate Project
          </button>
        </div>
      </div>

      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-[#e6dab4]/[0.02] rounded-full blur-[180px] pointer-events-none"></div>
    </section>
  );
};

export default ProgressUpdates;
