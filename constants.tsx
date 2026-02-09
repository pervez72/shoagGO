
import { Project, Service } from './types';

export interface CategorizedProject extends Project {
  group: string;
}

export interface Tool {
  name: string;
  category: string;
  description: string;
  iconUrl: string;
}

export const WORK_CATEGORIES = [
  "Podcast Intros",
  "Shortform",
  "Explainers SaaS/B2B",
  "Splash Animations",
  "Music Animations"
];

export const TOOLS: Tool[] = [
  {
    name: 'After Effects',
    category: 'Animations',
    description: 'For creating animations, motion graphics and compositing.',
    iconUrl: 'https://img.icons8.com/color/96/adobe-after-effects.png'
  },
  {
    name: 'Blender',
    category: '3D Graphics',
    description: 'Because some visuals just hit better in 3D!',
    iconUrl: 'https://img.icons8.com/color/96/blender-3d.png'
  },
  {
    name: 'Photoshop',
    category: 'Static Designs',
    description: 'For static designs and complex P.S to AE splash animation projects.',
    iconUrl: 'https://img.icons8.com/color/96/adobe-photoshop.png'
  },
  {
    name: 'FL Studio',
    category: 'Sound Design',
    description: 'For the sound design, giving the visuals a voice.',
    iconUrl: 'https://img.icons8.com/color/96/fl-studio.png'
  },
  {
    name: 'Framer',
    category: 'Web Design',
    description: 'Website creation for brands.',
    iconUrl: 'https://img.icons8.com/color/96/framer.png'
  }
];

export const CATEGORIZED_PROJECTS: CategorizedProject[] = [
  {
    id: 'p1',
    title: 'Nick Fuentes',
    category: 'Podcast Intro',
    group: 'Podcast Intros',
    videoUrl: 'https://player.vimeo.com/external/370371480.hd.mp4?s=33107062137917e761d408c5d27d88c9a63c63d4&profile_id=175',
    thumbnailUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800',
    year: '2024'
  },
  {
    id: 'p2',
    title: 'Roman Yampolsky',
    category: 'Podcast Intro',
    group: 'Podcast Intros',
    videoUrl: 'https://player.vimeo.com/external/434045526.sd.mp4?s=c74d8853ef86d3928a34954050d4d38e2b963e69&profile_id=165',
    thumbnailUrl: 'https://images.unsplash.com/photo-1478737270239-2fccd2c78621?auto=format&fit=crop&q=80&w=800',
    year: '2024'
  },
  {
    id: 'p3',
    title: 'Adley Kinsman',
    category: 'Podcast Intro',
    group: 'Podcast Intros',
    videoUrl: 'https://player.vimeo.com/external/459389137.hd.mp4?s=8c2c5a0f28e202570417937d570776b7e51a24d8&profile_id=170',
    thumbnailUrl: 'https://images.unsplash.com/photo-1559523161-0fc0d8b38a7a?auto=format&fit=crop&q=80&w=800',
    year: '2024'
  },
  {
    id: 'p4',
    title: 'Sadia Khan',
    category: 'Podcast Intro',
    group: 'Podcast Intros',
    videoUrl: 'https://player.vimeo.com/external/390176472.hd.mp4?s=d998f48466b04c8680798e9102431693d258ccf9&profile_id=175',
    thumbnailUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=800',
    year: '2023'
  },
  {
    id: 'p5',
    title: 'Chase Hughes',
    category: 'Podcast Intro',
    group: 'Podcast Intros',
    videoUrl: 'https://player.vimeo.com/external/517088432.hd.mp4?s=6a978f99052d9a34107b508f76020c666f082e6d&profile_id=175',
    thumbnailUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800',
    year: '2023'
  },
  {
    id: 'p6',
    title: 'Jon Zherka',
    category: 'Podcast Intro',
    group: 'Podcast Intros',
    videoUrl: 'https://player.vimeo.com/external/481545631.hd.mp4?s=6065520a0397b98d1a6c4217150c2688f00d8d77&profile_id=170',
    thumbnailUrl: 'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?auto=format&fit=crop&q=80&w=800',
    year: '2023'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Urban Genesis',
    category: 'Commercial / Color Grading',
    videoUrl: 'https://player.vimeo.com/external/370371480.hd.mp4?s=33107062137917e761d408c5d27d88c9a63c63d4&profile_id=175',
    thumbnailUrl: 'https://images.unsplash.com/photo-1493238792040-d710475a6d38?auto=format&fit=crop&q=80&w=1600',
    year: '2024'
  },
  {
    id: '2',
    title: 'Neon Pulse',
    category: 'Music Video / VFX',
    videoUrl: 'https://player.vimeo.com/external/434045526.sd.mp4?s=c74d8853ef86d3928a34954050d4d38e2b963e69&profile_id=165',
    thumbnailUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1600',
    year: '2023'
  },
  {
    id: '3',
    title: 'Ethereal Silence',
    category: 'Documentary / Storytelling',
    videoUrl: 'https://player.vimeo.com/external/459389137.hd.mp4?s=8c2c5a0f28e202570417937d570776b7e51a24d8&profile_id=170',
    thumbnailUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1600',
    year: '2023'
  },
  {
    id: '4',
    title: 'Veloce Racing',
    category: 'Sports / Fast-Cut Editing',
    videoUrl: 'https://player.vimeo.com/external/390176472.hd.mp4?s=d998f48466b04c8680798e9102431693d258ccf9&profile_id=175',
    thumbnailUrl: 'https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?auto=format&fit=crop&q=80&w=1600',
    year: '2024'
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Narrative Editing',
    description: 'Transforming raw footage into compelling stories. We focus on pacing, rhythm, and emotional resonance.'
  },
  {
    title: 'Cinematic Color Grading',
    description: 'Precision color treatment to establish atmosphere and mood for high-end brands.'
  },
  {
    title: 'Motion Graphics',
    description: 'Seamless digital elements from clean typography to complex compositing.'
  }
];
