import { CaseStudyData } from './types';

export const formStudio: CaseStudyData = {
  slug: 'form-studio',
  number: '05',
  projectType: 'Concept Exploration',
  icon: '🏗',
  filterCategory: 'architecture',
  businessProblem: 'Designing a 100 Lighthouse score spatial monograph for an award-winning international architecture practice.',
  industry: 'Architecture & Design',
  techStack: ['Next.js', 'React', 'Payload CMS', 'CSS Modules'],
  hero: {
    title: 'Form Studio',
    category: 'Architecture & Design',
    year: '2024',
    tagline: 'Minimalist portfolio showcasing spatial sculpture and form.',
    coverImage: '/images/project-architecture.jpg',
  },
  overview: {
    client: 'Form Studio Architects',
    role: 'Portfolio Architecture, Content Strategy & Custom CMS',
    duration: '8 Weeks',
    liveUrl: 'https://formstudio.arch',
    summary: 'A visual archive focusing on space, light, and natural materials for an award-winning international architecture practice.',
  },
  sections: [
    {
      type: 'hero',
      title: 'Form Studio',
      category: 'Architecture & Design',
      tagline: 'Minimalist spatial monograph for international architecture.',
      role: 'Monograph Design & Custom CMS Architecture',
      duration: '8 Weeks',
      industry: 'Architecture & Design',
      coverImage: '/images/project-architecture.jpg',
    },
    {
      type: 'snapshot',
      client: 'Form Studio Architects',
      industry: 'Architecture & Design',
      services: ['Monograph Strategy', 'Minimalist UI', 'Deep-Zoom CAD Viewer', 'Payload CMS'],
      timeline: '8 Weeks',
      platform: 'Digital Monograph Archive',
      liveUrl: 'https://formstudio.arch',
    },
    {
      type: 'problem',
      headline: 'Architecture portfolios should spotlight space, not decorative UI.',
      description: [
        'Form Studio wanted their website to feel like an architectural monograph — quiet, spacious, and unhurried.',
        'The UI needed to recede into the background so structural photography and architectural blueprints could take center stage.',
      ],
    },
    {
      type: 'goals',
      title: 'Design Goals',
      goals: [
        '100 Lighthouse score with zero layout shifts',
        'Deep-zoom CAD blueprint inspection tool',
        'Monochrome spatial grid with hairline dividers',
        'Lightweight headless publishing workflow',
      ],
    },
    {
      type: 'design_exploration',
      headline: 'Monochrome spatial grid with high-contrast typography.',
      steps: [
        {
          phase: '01. Monograph',
          title: 'Print Archival Layouts',
          desc: 'Studying physical architectural monographs by El Croquis and Detail Magazine.',
        },
        {
          phase: '02. Grid Rules',
          title: 'Spatial White Space',
          desc: 'Enforcing generous vertical margins and hairline 1px structural borders.',
        },
        {
          phase: '03. CAD Engine',
          title: 'Vector Blueprint Inspection',
          desc: 'Integrating deep-zoom vector blueprint viewer for structural blueprints.',
        },
        {
          phase: '04. Deployment',
          title: 'Global Monograph Launch',
          desc: 'Deploying sub-second static site generation on Vercel Edge.',
        },
      ],
    },
    {
      type: 'final_product',
      headline: 'Spatial Monograph Solution',
      screens: [
        {
          label: 'Spatial Monograph Portfolio',
          image: '/images/project-architecture.jpg',
          caption: 'Monochrome spatial layout featuring concrete structural forms.',
        },
        {
          label: 'Material Study & Blueprint Zoom',
          image: '/images/project-boutique.jpg',
          caption: 'Material texture study and vector blueprint viewer.',
        },
        {
          label: 'Exhibition Archive View',
          image: '/images/project-jewelry.jpg',
          caption: 'International architecture exhibition showcase.',
        },
      ],
    },
    {
      type: 'tech_stack',
      categories: [
        { category: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'CSS Modules'] },
        { category: 'CMS & Infrastructure', items: ['Payload CMS', 'Vercel Edge'] },
        { category: 'Design Systems', items: ['Figma', 'Architectural Typography', 'CAD Vector Format'] },
      ],
    },
    {
      type: 'results',
      headline: 'Performance & Portfolio Impact',
      outcomes: [
        '100 Lighthouse score across Performance, Accessibility, and Best Practices',
        '2.5x increase in qualified high-budget architectural client leads',
        'Sub-0.5s page rendering globally',
      ],
      metrics: [
        { value: '100', label: 'Lighthouse Score', detail: 'Zero bloat architecture portfolio' },
        { value: '2.5x', label: 'Inquiry Rate', detail: 'Higher client lead qualification' },
        { value: '< 0.5s', label: 'Page Load Speed', detail: 'Sub-second image rendering' },
        { value: '8w', label: 'Delivery Time', detail: 'From strategy to global deployment' },
      ],
    },
    {
      type: 'quote',
      quote: 'NavYug created a digital space that feels as calm and intentional as our physical architecture. Exceptional restraint.',
      author: 'Klaus Lindner',
      role: 'Principal Partner at Form Studio',
    },
  ],
  nextProject: {
    title: 'PayAtom',
    category: 'Fintech Platform',
    slug: 'payatom',
    coverImage: '/images/project-boutique.jpg',
  },
  prevProject: {
    title: 'Nexus Centre',
    category: 'Shopping Mall',
    slug: 'nexus-centre',
    coverImage: '/images/project-mall.jpg',
  },
};
