import { CaseStudyData } from './types';

export const maisonElara: CaseStudyData = {
  slug: 'maison-elara',
  number: '02',
  projectType: 'Client Flagship',
  icon: '🛍',
  filterCategory: 'commerce',
  businessProblem: 'Elevating boutique couture garments through slow luxury editorial storytelling and +68% higher AOV.',
  industry: 'Luxury Fashion',
  techStack: ['Next.js', 'Shopify API', 'GSAP', 'Sanity CMS'],
  hero: {
    title: 'Maison Elara',
    category: 'Boutique Fashion',
    year: '2024',
    tagline: 'Elevating boutique fashion with pure digital aesthetics.',
    coverImage: '/images/project-restaurant.jpg',
  },
  overview: {
    client: 'Maison Elara Paris',
    role: 'Art Direction, E-Commerce Flagship & Identity',
    duration: '10 Weeks',
    liveUrl: 'https://maisonelara.fr',
    summary: 'A clean, typography-led digital flagship designed to mirror the physical Paris atelier\'s calm, curated luxury atmosphere.',
  },
  sections: [
    {
      type: 'hero',
      title: 'Maison Elara',
      category: 'Boutique Fashion',
      tagline: 'Elevating boutique fashion with pure digital aesthetics.',
      role: 'Art Direction & Headless Storefront',
      duration: '10 Weeks',
      industry: 'Luxury Fashion',
      coverImage: '/images/project-restaurant.jpg',
    },
    {
      type: 'snapshot',
      client: 'Maison Elara Paris',
      industry: 'Luxury Fashion',
      services: ['Brand Direction', 'Editorial UX', 'Headless Shopify', 'Custom Motion'],
      timeline: '10 Weeks',
      platform: 'Headless E-Commerce Flagship',
      liveUrl: 'https://maisonelara.fr',
    },
    {
      type: 'problem',
      headline: 'Online storefronts often feel transactional rather than artisanal.',
      description: [
        'Maison Elara produces small-batch couture garments. Standard e-commerce templates failed to capture the subtle textures, tailors\' notes, and quiet luxury of the atelier.',
        'The client needed a digital presentation where imagery, editorial layout, and motion feel as refined as their physical garments.',
      ],
    },
    {
      type: 'goals',
      title: 'Strategic Goals',
      goals: [
        'Artisanal print lookbook feel in browser',
        'Sub-second image loading for high-res macro photos',
        'Fluid add-to-cart cart drawer experience',
        'Mobile lookbook layout optimization',
      ],
    },
    {
      type: 'design_exploration',
      headline: 'Curated editorial layouts with slow luxury pacing.',
      steps: [
        {
          phase: '01. Direction',
          title: 'Paris Atelier Moodboards',
          desc: 'Translating linen fabric tones and physical studio lighting into digital tokens.',
        },
        {
          phase: '02. Grid System',
          title: 'Asymmetric Editorial Grid',
          desc: 'Structuring unconventional image placement inspired by high-fashion magazine prints.',
        },
        {
          phase: '03. Headless Tech',
          title: 'Shopify Storefront API',
          desc: 'Decoupling React frontend from Shopify engine for instant page switching.',
        },
        {
          phase: '04. Launch',
          title: 'Global Flagship Release',
          desc: 'Launching international storefront with multi-currency checkout support.',
        },
      ],
    },
    {
      type: 'final_product',
      headline: 'Editorial Storefront Experience',
      screens: [
        {
          label: 'Collection Lookbook Page',
          image: '/images/project-restaurant.jpg',
          caption: 'Asymmetric collection gallery with high-resolution texture crops.',
        },
        {
          label: 'Tailor Notes & Garment Detail',
          image: '/images/project-boutique.jpg',
          caption: 'Fabric composition notes and artisanal studio origin story.',
        },
        {
          label: 'Mobile Lookbook Viewport',
          image: '/images/project-jewelry.jpg',
          caption: 'Mobile collection browsing experience.',
        },
      ],
    },
    {
      type: 'tech_stack',
      categories: [
        { category: 'Frontend', items: ['Next.js', 'React', 'CSS Modules', 'GSAP'] },
        { category: 'Commerce Engine', items: ['Shopify Headless API', 'GraphQL', 'Stripe'] },
        { category: 'Infrastructure', items: ['Vercel Edge', 'Sanity CMS'] },
      ],
    },
    {
      type: 'results',
      headline: 'Commercial Growth & Engagement',
      outcomes: [
        '+68% increase in Average Order Value (AOV)',
        'Average visitor session duration grew from 1.8 to 4.8 minutes',
        'Flawless image performance with zero layout shifts',
      ],
      metrics: [
        { value: '+68%', label: 'Average Order Value', detail: 'Increased bundle collection purchases' },
        { value: '4.8m', label: 'Session Duration', detail: 'Visitors spent 2.5x longer exploring lookbooks' },
        { value: '98', label: 'Performance Score', detail: 'High-res image pipeline optimized' },
        { value: '10w', label: 'Delivery Time', detail: 'From visual direction to live storefront' },
      ],
    },
    {
      type: 'quote',
      quote: 'They understood our aesthetic vision instantly and built a digital flagship that elevated our brand on an international stage.',
      author: 'Marcello Vance',
      role: 'Creative Director at Maison Elara',
    },
  ],
  nextProject: {
    title: 'Lumière Jewels',
    category: 'High Jewelry',
    slug: 'lumiere-jewels',
    coverImage: '/images/project-jewelry.jpg',
  },
  prevProject: {
    title: 'PayAtom',
    category: 'Fintech Platform',
    slug: 'payatom',
    coverImage: '/images/project-boutique.jpg',
  },
};
