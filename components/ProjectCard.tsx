
import React, { useRef, useState, useEffect } from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (!isPlaying) {
      videoRef.current?.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    videoRef.current?.pause();
    setIsPlaying(false);
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const newMuted = !isMuted;
      videoRef.current.muted = newMuted;
      setIsMuted(newMuted);
    }
  };

  return (
    <div 
      className={`group relative h-[85vh] w-full overflow-hidden interactive transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${isHovered ? 'scale-[1.01] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.9)] z-10' : 'scale-100 shadow-none'}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="article"
      aria-label={`Project: ${project.title}, Category: ${project.category}`}
    >
      {/* Background Image/Thumbnail - Refined scale and blur crossfade */}
      <img 
        src={project.thumbnailUrl} 
        alt="" 
        role="presentation"
        className={`absolute inset-0 w-full h-full object-cover will-change-transform transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${
          isHovered ? 'scale-[1.08] blur-[10px] opacity-0' : 'scale-100 blur-0 opacity-100'
        }`}
      />

      {/* Video Preview - Synchronized with thumbnail scale */}
      <video
        ref={videoRef}
        src={project.videoUrl}
        muted={isMuted}
        loop
        playsInline
        className={`absolute inset-0 w-full h-full object-cover will-change-transform transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${
          isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.08]'
        }`}
      />

      {/* Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-1000 ${isHovered ? 'opacity-40' : 'opacity-70'}`}></div>

      {/* Video Controls Overlay - Appears on Hover */}
      <div className={`absolute bottom-32 left-8 md:left-16 z-30 flex items-center gap-4 transition-all duration-500 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <button 
          onClick={togglePlay}
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all pointer-events-auto"
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          {isPlaying ? (
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          ) : (
            <svg className="w-4 h-4 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          )}
        </button>

        <button 
          onClick={toggleMute}
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all pointer-events-auto"
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          {isMuted ? (
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.06.05-.11.1-.17.14L15 19.14l1.27 1.27 1.41-1.41L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
          ) : (
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
          )}
        </button>
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-16 z-20 pointer-events-none">
        <div className="flex justify-between items-start">
          <span className="text-[10px] uppercase tracking-[0.4em] font-black text-white/40">
            {project.category}
          </span>
          <span className="text-xs font-black text-white/20">
            [ {index + 1} / 0{6} ]
          </span>
        </div>

        <div className="flex justify-between items-end">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.3em] font-black text-white/40 mb-3">
              Release — {project.year}
            </span>
            <h3 className="text-5xl md:text-8xl font-display font-black tracking-tighter leading-none transition-transform duration-1000 group-hover:-translate-y-4">
              {project.title}
            </h3>
          </div>
          <div className="hidden md:block">
             <button 
              className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center transition-all duration-700 group-hover:bg-white group-hover:border-white pointer-events-auto"
              aria-label={`View Case Study for ${project.title}`}
             >
                <svg className={`w-8 h-8 transition-all duration-700 ${isHovered ? 'text-black translate-x-1' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
