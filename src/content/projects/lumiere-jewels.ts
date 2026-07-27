import { CaseStudyData } from './types';

export const lumiereJewels: CaseStudyData = {
  slug: 'lumiere-jewels',
  number: '03',
  projectType: 'Concept Exploration',
  icon: '💎',
  filterCategory: 'commerce',
  businessProblem: 'Rendering realistic 60 FPS 3D gemstone light refractions directly in browser for high-end consultations.',
  industry: 'Fine Jewelry & WebGL',
  techStack: ['Three.js', 'WebGL', 'GLSL Shaders', 'Next.js'],
  hero: {
    title: 'Lumière Jewels',
    category: 'High Jewelry',
    year: '2024',
    tagline: 'Cinematic, slow-paced showcase for high-end luxury ornaments.',
    coverImage: '/images/project-jewelry.jpg',
  },
  overview: {
    client: 'Lumière Geneva',
    role: '3D WebGL Experience & Digital Catalogue',
    duration: '14 Weeks',
    liveUrl: 'https://lumierejewels.ch',
    summary: 'A luxury digital presentation using dark mode elegance and macro camera details to elevate fine jewelry craft.',
  },
  sections: [
    {
      type: 'hero',
      title: 'Lumière Jewels',
      category: 'High Jewelry',
      tagline: 'Cinematic 3D WebGL showcase for high-end luxury ornaments.',
      role: '3D Shader Development & Digital Catalogue',
      duration: '14 Weeks',
      industry: 'Fine Jewelry & WebGL',
      coverImage: '/images/project-jewelry.jpg',
    },
    {
      type: 'snapshot',
      client: 'Lumière Geneva',
      industry: 'Fine Jewelry & WebGL',
      services: ['3D WebGL Development', 'GLSL Ray-Marching Shaders', 'Dark Mode UI', 'Catalogue CMS'],
      timeline: '14 Weeks',
      platform: 'Interactive 3D Web Application',
      liveUrl: 'https://lumierejewels.ch',
    },
    {
      type: 'problem',
      headline: 'High-end jewelry requires extreme detail and light interaction.',
      description: [
        'Gemstone cuts and diamond facets lose their brilliance when compressed into static flat product photos.',
        'Lumière needed a WebGL lighting engine that rendered realistic gem refractions directly in the browser.',
      ],
    },
    {
      type: 'goals',
      title: 'Technical Goals',
      goals: [
        '60 FPS 3D gemstone rendering on mobile devices',
        'Physical ray-marching light refractions',
        'Calm, dark-mode luxury presentation',
        'Seamless consultation booking integration',
      ],
    },
    {
      type: 'design_exploration',
      headline: 'Custom WebGL shaders and dark mode visual pacing.',
      steps: [
        {
          phase: '01. Shader R&D',
          title: 'Ray-Marching Refraction Shaders',
          desc: 'Simulating diamond index of refraction (IOR 2.42) in WebGL shaders.',
        },
        {
          phase: '02. 3D Models',
          title: 'Precision CAD Optimization',
          desc: 'Compressing high-poly jewelry models into lightweight Draco GLTF files.',
        },
        {
          phase: '03. Lighting',
          title: 'Studio Environment Maps',
          desc: 'Fine-tuning HDRI lighting maps for realistic sparkle reflection.',
        },
        {
          phase: '04. Deployment',
          title: 'Global Edge Streaming',
          desc: 'Streaming 3D assets progressively for sub-second page loads.',
        },
      ],
    },
    {
      type: 'final_product',
      headline: '3D Shader Solution',
      screens: [
        {
          label: 'Diamond Ring 3D Viewer',
          image: '/images/project-jewelry.jpg',
          caption: 'Real-time 3D diamond refraction and rotation interface.',
        },
        {
          label: 'Gemologist Certification View',
          image: '/images/project-boutique.jpg',
          caption: 'Interactive gemstone grade verification report.',
        },
        {
          label: 'Geneva Atelier Catalogue',
          image: '/images/project-architecture.jpg',
          caption: 'Dark mode collection view for high-net-worth clients.',
        },
      ],
    },
    {
      type: 'tech_stack',
      categories: [
        { category: '3D & Graphics', items: ['Three.js', 'GLSL Shaders', 'Draco Compression', 'WebGL'] },
        { category: 'Frontend', items: ['Next.js', 'React', 'TypeScript'] },
        { category: 'CMS & Infrastructure', items: ['Sanity CMS', 'Vercel Edge'] },
      ],
    },
    {
      type: 'results',
      headline: 'Client Engagement & Consultation Impact',
      outcomes: [
        '+84% increase in private consultation bookings',
        '60 FPS rendering maintained across 94% of mobile devices',
        'Featured in international digital design publications',
      ],
      metrics: [
        { value: '+84%', label: 'Inquiry Conversions', detail: 'Private consultation bookings doubled' },
        { value: '60 FPS', label: 'WebGL Frame Rate', detail: 'Smooth 3D rendering on mobile GPUs' },
        { value: '96', label: 'Lighthouse Score', detail: 'Optimized 3D asset streaming' },
        { value: '14w', label: 'Delivery Time', detail: 'From 3D shader research to launch' },
      ],
    },
    {
      type: 'quote',
      quote: 'Sub-second load times, flawless motion, and clear communication. The WebGL shaders brought our diamonds to life.',
      author: 'Sarah Chen',
      role: 'Product Lead at Lumière Jewels',
    },
  ],
  nextProject: {
    title: 'Nexus Centre',
    category: 'Shopping Mall',
    slug: 'nexus-centre',
    coverImage: '/images/project-mall.jpg',
  },
  prevProject: {
    title: 'Maison Elara',
    category: 'Boutique Fashion',
    slug: 'maison-elara',
    coverImage: '/images/project-restaurant.jpg',
  },
};
