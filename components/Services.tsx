
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-[#080808] px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-white/30 mb-8">What I Do</h2>
            <div className="text-5xl md:text-7xl font-display font-bold tracking-tighter leading-none mb-10">
              SOLUTIONS FOR <br/> <span className="text-white/40 italic">MODERN</span> MEDIA.
            </div>
            <p className="text-xl text-white/50 leading-relaxed font-light max-w-lg">
              Each project is a unique puzzle. I combine technical mastery with 
              artistic intuition to deliver results that don't just look good, but resonate deeply.
            </p>
          </div>
          
          <div className="space-y-12">
            {SERVICES.map((service, index) => (
              <div key={index} className="group border-b border-white/10 pb-12 last:border-0">
                <div className="flex gap-8 items-start">
                  <span className="text-sm font-bold text-white/20 mt-2">0{index + 1}</span>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:translate-x-4 transition-transform duration-500 tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-white/40 leading-relaxed max-w-md">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
