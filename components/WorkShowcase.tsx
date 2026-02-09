
import React, { useState } from 'react';
import { WORK_CATEGORIES, CATEGORIZED_PROJECTS } from '../constants';

const WorkShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(WORK_CATEGORIES[0]);

  const filteredProjects = CATEGORIZED_PROJECTS.filter(p => p.group === activeCategory);

  return (
    <section className="py-24 px-6 md:px-12 bg-black relative">
      <div className="max-w-screen-2xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <h2 className="text-6xl md:text-[120px] font-display font-black leading-[0.85] tracking-tighter mb-4 reveal">
              Explore <br /> my work
            </h2>
            <p className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-black text-white/40 reveal">
              Present across variety of scopes
            </p>
          </div>
          <div className="text-right max-w-xs reveal">
            <p className="text-[#6bb09c] text-sm md:text-base font-medium">
              Some of my best picked projects done from 2023 to present
            </p>
          </div>
        </div>

        {/* Main Dashboard Container */}
        <div className="relative rounded-[40px] bg-[#0c0c0c] border border-white/5 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row min-h-[700px] reveal">
          {/* Left Sidebar */}
          <div className="w-full lg:w-72 bg-[#080808] p-8 flex flex-col border-r border-white/5">
            <h3 className="text-xs uppercase tracking-[0.3em] font-black text-white/30 mb-10">Categories</h3>
            <div className="flex flex-col gap-3 mb-auto">
              {WORK_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`group/btn relative overflow-hidden text-left px-6 py-4 rounded-xl text-[10px] uppercase tracking-[0.2em] font-black transition-all duration-500 interactive ${
                    activeCategory === cat 
                    ? 'text-black' 
                    : 'text-white/40 hover:text-white'
                  }`}
                >
                  {/* Sliding Background Layer */}
                  <div 
                    className={`absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      activeCategory === cat 
                      ? 'bg-[#e6dab4] translate-y-0' 
                      : 'bg-white/5 translate-y-full group-hover/btn:translate-y-0'
                    }`}
                  />
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </div>

            <div className="mt-12 space-y-4">
              <button className="w-full py-4 px-6 bg-[#e6dab4]/10 border border-[#e6dab4]/20 text-[#e6dab4] rounded-xl text-[10px] font-black uppercase tracking-widest interactive flex items-center justify-center gap-2 hover:bg-[#e6dab4] hover:text-black transition-all duration-500">
                Case Study 👀
              </button>
              <button className="w-full py-4 px-6 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-widest interactive hover:scale-[0.98] transition-all">
                Start A Project
              </button>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="flex-1 p-8 md:p-12 overflow-y-auto max-h-[800px] bg-[#0c0c0c]">
            <div className="mb-10 flex justify-between items-end border-b border-white/5 pb-8">
              <div>
                <h4 className="text-xl font-display font-black tracking-tight mb-2 text-white">{activeCategory}</h4>
                <p className="text-xs text-white/40 font-medium tracking-wide">High-end, maximum impact, 2D & 3D intros/trailers.</p>
              </div>
              <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">
                {filteredProjects.length} Projects
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <div key={project.id} className="group relative rounded-2xl overflow-hidden bg-black border border-white/5 transition-all duration-700 hover:border-white/20 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={project.thumbnailUrl} 
                      alt={project.title} 
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500 shadow-2xl">
                        <svg className="w-5 h-5 translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/5 group-hover:bg-[#e6dab4] transition-colors duration-500 py-4 px-6 flex justify-between items-center">
                    <span className="text-white group-hover:text-black text-[11px] font-black tracking-tight uppercase">{project.title}</span>
                    <span className="text-white/20 group-hover:text-black/40 text-[9px] font-bold">2024</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkShowcase;
