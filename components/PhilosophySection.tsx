
import React from 'react';

const PhilosophySection: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-[#0a0a0a] overflow-hidden relative">
      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        
        {/* Text Content */}
        <div className="flex-1 z-10">
          <div className="reveal">
            <h2 className="text-5xl md:text-7xl font-display font-black leading-[1.1] tracking-tighter mb-8 text-white">
              Intentional <br />
              Cinematic <br />
              Visuals. <br />
              Clear <span className="relative inline-block">
                Stories.
                <span className="absolute -bottom-1 -left-1 -right-1 h-1 bg-white/20 rounded-full"></span>
                <span className="absolute -top-1 -bottom-1 -left-2 w-[2px] bg-white/40"></span>
                <span className="absolute -top-1 -bottom-1 -right-2 w-[2px] bg-white/40"></span>
              </span>
            </h2>
            
            <div className="max-w-md space-y-6">
              <p className="text-lg md:text-xl text-white/60 font-light leading-relaxed">
                Appealing 2D, 3D, and cinematic motion where 
                every frame is designed to communicate, not decorate.
              </p>
              <p className="text-lg md:text-xl text-white/60 font-light leading-relaxed">
                Visuals built with clarity, taste, and experience, 
                understanding your goal instantly without over-explaining.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-12">
              <button className="px-8 py-4 bg-[#2a2a2a] hover:bg-[#333] border border-white/5 rounded-2xl flex items-center gap-3 transition-all interactive shadow-2xl">
                <span className="text-sm font-bold tracking-tight">Got a Project?</span>
                <span className="text-lg">💬</span>
              </button>
              <button className="px-8 py-4 bg-[#1a1a1a] hover:bg-[#222] border border-white/5 rounded-2xl flex items-center gap-3 transition-all interactive shadow-2xl">
                <span className="text-sm font-bold tracking-tight text-white/70">Reviews</span>
                <span className="text-lg">⭐</span>
              </button>
            </div>
          </div>
        </div>

        {/* Graphical Composition */}
        <div className="flex-1 relative h-[500px] md:h-[700px] w-full max-w-2xl">
          {/* Large decorative shape */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-white/[0.03] to-transparent rounded-[100px] rotate-12 reveal"></div>
          
          {/* Floating Cards */}
          <div className="relative w-full h-full">
            {/* Card 1: Product/3D */}
            <div className="absolute top-[10%] left-[5%] w-[55%] aspect-video rounded-3xl overflow-hidden shadow-2xl reveal hover:scale-105 transition-transform duration-700" style={{ transitionDelay: '0.1s' }}>
              <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800" alt="3D Visual" className="w-full h-full object-cover grayscale opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>

            {/* Card 2: Process */}
            <div className="absolute top-[25%] right-0 w-[50%] aspect-video rounded-3xl overflow-hidden shadow-2xl reveal hover:scale-105 transition-transform duration-700" style={{ transitionDelay: '0.3s' }}>
              <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800" alt="Process" className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                <span className="text-[10px] font-mono text-yellow-400 font-bold uppercase tracking-widest italic">Working process</span>
              </div>
            </div>

            {/* Card 3: Cinematic */}
            <div className="absolute bottom-[20%] left-0 w-[50%] aspect-video rounded-3xl overflow-hidden shadow-2xl reveal hover:scale-105 transition-transform duration-700" style={{ transitionDelay: '0.2s' }}>
              <img src="https://images.unsplash.com/photo-1492691523567-6119203a9fa6?auto=format&fit=crop&q=80&w=800" alt="Cinematic Narrative" className="w-full h-full object-cover opacity-80" />
            </div>

            {/* Card 4: Animation Rig */}
            <div className="absolute bottom-[10%] right-[10%] w-[50%] aspect-video rounded-3xl overflow-hidden shadow-2xl reveal hover:scale-105 transition-transform duration-700" style={{ transitionDelay: '0.4s' }}>
              <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800" alt="Creative Design" className="w-full h-full object-cover opacity-70" />
              <div className="absolute inset-0 border border-white/10 rounded-3xl"></div>
            </div>
          </div>
        </div>

      </div>
      
      {/* Background Ambience */}
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/[0.02] blur-[150px] rounded-full pointer-events-none"></div>
    </section>
  );
};

export default PhilosophySection;
