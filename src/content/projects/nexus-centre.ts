import { CaseStudyData } from './types';

export const nexusCentre: CaseStudyData = {
  slug: 'nexus-centre',
  number: '04',
  projectType: 'Client Flagship',
  icon: '🏬',
  filterCategory: 'retail',
  businessProblem: 'Streamlining real-time spatial wayfinding for 120,000+ monthly venue visitors with vector floor maps.',
  industry: 'Retail & Spatial Real Estate',
  techStack: ['Next.js', 'SVG Vector Engine', 'Payload CMS', 'WebSockets'],
  hero: {
    title: 'Nexus Centre',
    category: 'Shopping Mall',
    year: '2024',
    tagline: 'A modern, bold architectural identity and interactive directory.',
    coverImage: '/images/project-mall.jpg',
  },
  overview: {
    client: 'Nexus Real Estate Group',
    role: 'Spatial Web Platform, Interactive Directory & Brand Identity',
    duration: '12 Weeks',
    liveUrl: 'https://nexuscentre.com',
    summary: 'Bold typography, interactive spatial directories, and digital signage systems for a premier lifestyle destination.',
  },
  sections: [
    {
      type: 'hero',
      title: 'Nexus Centre',
      category: 'Shopping Mall',
      tagline: 'Spatial web platform and interactive venue directory.',
      role: 'Spatial Web UX & Physical Kiosk Software',
      duration: '12 Weeks',
      industry: 'Retail & Spatial Real Estate',
      coverImage: '/images/project-mall.jpg',
    },
    {
      type: 'snapshot',
      client: 'Nexus Real Estate Group',
      industry: 'Retail & Spatial Real Estate',
      services: ['Spatial Map Engine', 'Interactive Directory', 'CMS Sync', 'Touchscreen Kiosks'],
      timeline: '12 Weeks',
      platform: 'Web & Physical Touchscreen Kiosks',
      liveUrl: 'https://nexuscentre.com',
    },
    {
      type: 'problem',
      headline: 'Physical venues need real-time spatial navigation and event sync.',
      description: [
        'Visitors at Nexus Centre struggled to find retail stores across 4 floors using static map stands.',
        'The client required a unified spatial web portal accessible via phone QR codes and interactive touchscreen kiosks.',
      ],
    },
    {
      type: 'goals',
      title: 'Operational Goals',
      goals: [
        'Instant mobile map loading inside building cellular dead zones',
        'Turn-by-turn tenant pathfinding across 4 floors',
        'Real-time tenant CMS sync for physical kiosks & web',
        'Automated event & promotion broadcast system',
      ],
    },
    {
      type: 'design_exploration',
      headline: 'Vector spatial maps with real-time tenant directory sync.',
      steps: [
        {
          phase: '01. Wayfinding',
          title: 'Spatial Grid Mapping',
          desc: 'Digitizing CAD architectural floor plans into interactive SVG vector layers.',
        },
        {
          phase: '02. Pathfinding',
          title: 'Dijkstra Route Algorithm',
          desc: 'Engineered lightweight client-side route calculation between retail points.',
        },
        {
          phase: '03. Kiosk Software',
          title: 'Touchscreen Interface',
          desc: 'Building high-contrast touchscreen kiosk UI for 55-inch physical stands.',
        },
        {
          phase: '04. Rollout',
          title: 'Venue Launch',
          desc: 'Deploying QR wayfinding stickers and physical kiosk software across 4 levels.',
        },
      ],
    },
    {
      type: 'final_product',
      headline: 'Spatial Map Solution',
      screens: [
        {
          label: 'Interactive Floor Map View',
          image: '/images/project-mall.jpg',
          caption: 'SVG vector map with floor switcher and search filter.',
        },
        {
          label: 'Physical Touchscreen Kiosk UI',
          image: '/images/project-architecture.jpg',
          caption: 'High-contrast large screen UI deployed across venue touchstands.',
        },
        {
          label: 'Mobile Web Pathfinding',
          image: '/images/project-boutique.jpg',
          caption: 'Mobile pathfinding route instructions accessed via QR code.',
        },
      ],
    },
    {
      type: 'tech_stack',
      categories: [
        { category: 'Frontend & Maps', items: ['Next.js', 'React', 'SVG Vector Engine', 'TypeScript'] },
        { category: 'Backend & Sync', items: ['Payload CMS', 'PostgreSQL', 'WebSockets API'] },
        { category: 'Design & Systems', items: ['Figma', 'Environmental Graphics', 'Wayfinding Icons'] },
      ],
    },
    {
      type: 'results',
      headline: 'Visitor Satisfaction & Performance Results',
      outcomes: [
        '120,000+ monthly active visitors using the digital directory',
        'Directory search time reduced by 45% (under 10 seconds per lookup)',
        'Zero layout shifts during floor map zooming',
      ],
      metrics: [
        { value: '120k+', label: 'Monthly Visitors', detail: 'Active users accessing digital directory' },
        { value: '-45%', label: 'Directory Search Time', detail: 'Visitors found stores in under 10 seconds' },
        { value: '99', label: 'Lighthouse Score', detail: 'Zero layout shift vector map rendering' },
        { value: '12w', label: 'Delivery Time', detail: 'From spatial planning to kiosk rollout' },
      ],
    },
    {
      type: 'quote',
      quote: 'The digital directory transformed how visitors experience Nexus Centre. Navigation is fast, intuitive, and modern.',
      author: 'David Sterling',
      role: 'Operations Director at Nexus Real Estate',
    },
  ],
  nextProject: {
    title: 'Form Studio',
    category: 'Architecture & Design',
    slug: 'form-studio',
    coverImage: '/images/project-architecture.jpg',
  },
  prevProject: {
    title: 'Lumière Jewels',
    category: 'High Jewelry',
    slug: 'lumiere-jewels',
    coverImage: '/images/project-jewelry.jpg',
  },
};
