
import React, { useState } from 'react';
import { TOOLS } from '../constants';

interface Client {
  name: string;
  role: string;
  img: string;
  projectsCount: number;
  description: string;
  x: string;
  y: string;
}

const SoftwareAndCTA: React.FC = () => {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const clients: Client[] = [
    { 
      name: 'Jack Neel', 
      role: 'Digital Creator',
      img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop', 
      projectsCount: 6,
      description: 'A popular digital creator on YouTube known for his podcasts and top notch intros production.',
      x: '15%', 
      y: '30%' 
    },
    { 
      name: 'Sarah Chen', 
      role: 'SaaS Founder',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop', 
      projectsCount: 5,
      description: 'Leading B2B explainers for Series A tech startups across Silicon Valley.',
      x: '25%', 
      y: '65%' 
    },
    { 
      name: 'Alex Rivera', 
      role: 'Music Artist',
      img: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&h=200&fit=crop', 
      projectsCount: 30,
      description: 'Visual identity and music animations for global tours and album rollouts.',
      x: '35%', 
      y: '15%' 
    },
    { 
      name: 'Emily Davis', 
      role: 'Brand Manager',
      img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop', 
      projectsCount: 6,
      description: 'Directing high-fashion commercial narratives for luxury lifestyle brands.',
      x: '52%', 
      y: '28%' 
    },
    { 
      name: 'Michael Wong', 
      role: 'Tech Influencer',
      img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop', 
      projectsCount: 5,
      description: 'Streamlining high-impact shortform content for multi-platform distribution.',
      x: '65%', 
      y: '10%' 
    },
    { 
      name: 'Anna Schmidt', 
      role: 'Producer',
      img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop', 
      projectsCount: 38,
      description: 'Long-term collaborative partner for documentary-style brand storytelling.',
      x: '78%', 
      y: '60%' 
    },
    { 
      name: 'Tunecraft', 
      role: 'Audio Agency',
      img: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=200&h=200&fit=crop', 
      projectsCount: 7,
      description: 'Exclusive motion designer for agency-wide splash animations and logo reveals.',
      x: '85%', 
      y: '25%' 
    },
  ];

  return (
    <div className="bg-black">
      {/* Trusted and Known Section - Reconstructed Dark Theme */}
      <section className="py-32 px-6 md:px-12 relative overflow-hidden min-h-[90vh] flex flex-col items-center bg-[#050505]" onClick={() => setSelectedClient(null)}>
        <div className="text-center z-10 mb-20 reveal pt-20">
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight mb-2 text-white">Trusted and Known</h2>
          <p className="text-[10px] uppercase tracking-[0.4em] font-black text-white/30">Among clients and communities</p>
        </div>

        {/* Floating Avatars Container */}
        <div className="absolute inset-0 w-full h-full">
          {clients.map((client, i) => (
            <div 
              key={i}
              className="absolute animate-float-slow reveal"
              style={{ 
                left: client.x, 
                top: client.y, 
                animationDelay: `${i * 0.7}s`,
                transitionDelay: `${i * 0.1}s`
              }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedClient(client);
              }}
            >
              <div className="relative group flex flex-col items-center">
                {/* Avatar with Badges */}
                <div className="relative interactive">
                  <div className={`w-20 h-20 md:w-28 md:h-28 rounded-full border-4 border-white/10 overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.5)] transition-all duration-500 ${selectedClient?.name === client.name ? 'scale-110 border-[#22c55e]' : 'group-hover:scale-105 border-white/20'}`}>
                    <img src={client.img} alt={client.name} className="w-full h-full object-cover transition-all grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100" />
                  </div>
                  
                  {/* Green Badge */}
                  <div className="absolute -top-1 -right-1 w-8 h-8 bg-[#22c55e] rounded-full border-2 border-[#050505] flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>

                  {/* Project Count Badge */}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-lg">
                    <span className="text-[9px] font-black text-white whitespace-nowrap">{client.projectsCount} projects</span>
                  </div>
                </div>

                {/* Info Card Pop-up - Reconstructed Dark Theme */}
                {selectedClient?.name === client.name && (
                  <div className="absolute top-[120%] left-1/2 -translate-x-1/2 w-64 p-6 bg-[#121212]/90 backdrop-blur-xl rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.8)] border border-white/10 z-[100] animate-fadeIn">
                    <h3 className="text-base font-black text-white mb-1">{client.name}</h3>
                    <p className="text-[12px] text-white/60 font-medium mb-3 leading-tight">{client.description}</p>
                    <div className="h-[1px] w-full bg-white/5 mb-3"></div>
                    <span className="text-[9px] uppercase tracking-widest font-black text-white/30">{client.role}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Software I Use Section */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight mb-2">Software I Use</h2>
            <p className="text-[10px] uppercase tracking-[0.4em] font-black text-white/30">Info for fellow geeks</p>
          </div>

          <div className="relative rounded-[50px] bg-gradient-to-r from-[#f7e6d2]/10 to-transparent border border-white/5 p-10 md:p-20 overflow-hidden reveal">
             {/* Background Glow */}
             <div className="absolute top-0 right-0 w-[50%] h-full bg-[#f7e6d2]/[0.02] blur-[100px] pointer-events-none"></div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-16 relative z-10">
                {TOOLS.map((tool, i) => (
                  <div key={i} className="flex gap-6 items-start group">
                    <div className="w-12 h-12 flex-shrink-0 transition-all duration-500 transform group-hover:-translate-y-1 group-hover:scale-110">
                      <img src={tool.iconUrl} alt={tool.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xs font-black uppercase tracking-widest text-white/80">{tool.name}</h3>
                      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30">{tool.category}</p>
                      <p className="text-[11px] text-white/50 leading-relaxed font-medium mt-2 max-w-[200px] group-hover:text-white/70 transition-colors">
                        {tool.description}
                      </p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-48 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter mb-8 reveal">
            Let's Make Your Next <br /> Video Happen
          </h2>
          <p className="text-sm md:text-base text-white/40 font-medium leading-relaxed mb-12 reveal" style={{ transitionDelay: '0.1s' }}>
            Share your vision and objectives. Let me handle the entire production process, 
            scripting, design, animation, and delivery. <br />
            So you can focus on what matters most.
          </p>
          <button className="px-16 py-6 bg-white text-black rounded-full text-[10px] font-black uppercase tracking-[0.4em] interactive hover:scale-105 transition-all shadow-[0_20px_60px_rgba(255,255,255,0.1)] reveal" style={{ transitionDelay: '0.2s' }}>
            Start A Project
          </button>
        </div>
      </section>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(15px, -25px); }
          66% { transform: translate(-15px, 15px); }
        }
        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translate(-50%, 10px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default SoftwareAndCTA;
