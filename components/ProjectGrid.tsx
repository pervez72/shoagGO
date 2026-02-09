
import React from 'react';
import { PROJECTS } from '../constants';
import ProjectCard from './ProjectCard';

const ProjectGrid: React.FC = () => {
  return (
    <section id="projects" className="py-40 bg-black" aria-labelledby="projects-heading">
      <div className="px-6 md:px-12 mb-32 flex flex-col md:flex-row md:items-end justify-between gap-12">
        <div className="reveal">
          <h2 id="projects-heading" className="text-[10px] uppercase tracking-[0.6em] font-black text-white/20 mb-10">Selected Commissions</h2>
          <div className="text-5xl md:text-8xl font-display font-black tracking-tighter max-w-4xl leading-[0.85]">
            DIRECTING THE <br/> <span className="italic outline-text text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.4)]">NARRATIVE</span>
          </div>
        </div>
        <div className="text-right hidden md:block reveal" style={{ transitionDelay: '0.2s' }}>
          <span className="text-[10vw] font-display font-black text-white/[0.03] leading-none">WORKS</span>
        </div>
      </div>
      
      <div className="flex flex-col">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
      
      <div className="py-40 text-center reveal">
        <button 
          className="text-[10px] uppercase tracking-[0.4em] font-black interactive px-16 py-8 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all duration-700"
          aria-label="View more projects in the archives"
        >
          View Full Archive / Case Studies
        </button>
      </div>
    </section>
  );
};

export default ProjectGrid;
