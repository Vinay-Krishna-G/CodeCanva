import { CaseStudyData } from './types';

export const payatom: CaseStudyData = {
  slug: 'payatom',
  number: '01',
  projectType: 'Client Flagship',
  icon: '💳',
  filterCategory: 'ai',
  businessProblem: 'Helping global platforms process sub-second multi-currency settlements with zero data latency.',
  industry: 'FinTech & Banking',
  techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe'],
  hero: {
    title: 'PayAtom',
    category: 'Fintech Platform',
    year: '2025',
    tagline: 'Modern payment infrastructure & global banking OS for high-growth tech platforms.',
    coverImage: '/images/project-boutique.jpg',
  },
  overview: {
    client: 'PayAtom Global Inc.',
    role: 'Product Strategy, Web Architecture & Brand System',
    duration: '12 Weeks',
    liveUrl: 'https://payatom.io',
    summary: 'PayAtom needed a high-performance digital flagship to communicate enterprise-grade multi-currency settlement capabilities to institutional partners and modern tech platforms.',
  },
  sections: [
    {
      type: 'hero',
      title: 'PayAtom',
      category: 'FinTech Platform',
      tagline: 'Modern payment infrastructure for growing businesses.',
      role: 'Product Design & Web Architecture',
      duration: '12 Weeks',
      industry: 'FinTech & Banking',
      coverImage: '/images/project-boutique.jpg',
    },
    {
      type: 'snapshot',
      client: 'PayAtom Global Inc.',
      industry: 'FinTech & Banking',
      services: ['Product Strategy', 'UX/UI Architecture', 'Next.js Frontend', 'API Engine'],
      timeline: '12 Weeks',
      platform: 'Enterprise Web Application',
      liveUrl: 'https://payatom.io',
    },
    {
      type: 'problem',
      headline: 'Legacy financial platforms feel dense, slow, and opaque.',
      description: [
        'Institutional financial software traditionally suffers from bloated dashboard interfaces, obscure pricing structures, and slow page loads.',
        'PayAtom required a brand identity and web flagship that felt crisp, instant, and transparent while processing sub-second multi-currency settlement requests.',
      ],
    },
    {
      type: 'goals',
      title: 'Strategic Goals',
      goals: [
        'Faster merchant onboarding flow',
        'Sub-100ms UI transaction responsiveness',
        'Mobile-first responsive architecture',
        'Multi-currency balance streaming',
        'Enterprise partner dashboard',
      ],
    },
    {
      type: 'design_exploration',
      headline: 'Engineering radical speed and minimalist financial clarity.',
      steps: [
        {
          phase: '01. Sketches',
          title: 'Transaction Flow Architecture',
          desc: 'Mapping multi-currency balance streaming and merchant settlement routes.',
        },
        {
          phase: '02. Wireframes',
          title: 'Low-Friction Dashboard Grid',
          desc: 'Designing clean modular cards for real-time payout activity tracking.',
        },
        {
          phase: '03. High Fidelity',
          title: 'Dark Mode Financial Design Tokens',
          desc: 'Crafting precision typography and high-contrast dark visual components.',
        },
        {
          phase: '04. Final Product',
          title: 'Production React Application',
          desc: 'Deploying sub-second Next.js web application with edge API streaming.',
        },
      ],
    },
    {
      type: 'final_product',
      headline: 'Designed Experience',
      screens: [
        {
          label: 'Global Settlement Dashboard',
          image: '/images/project-boutique.jpg',
          caption: 'Real-time multi-currency transaction tracking matrix.',
        },
        {
          label: 'Merchant Payout Terminal',
          image: '/images/project-restaurant.jpg',
          caption: 'Instant payout scheduling and multi-bank account routing.',
        },
        {
          label: 'Mobile Card Issuing UI',
          image: '/images/project-jewelry.jpg',
          caption: 'Responsive card creation interface optimized for smartphones.',
        },
      ],
    },
    {
      type: 'tech_stack',
      categories: [
        { category: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
        { category: 'Backend & APIs', items: ['Node.js', 'Express', 'PostgreSQL', 'Redis'] },
        { category: 'Infrastructure', items: ['Vercel Edge', 'Cloudflare', 'Docker', 'Stripe API'] },
      ],
    },
    {
      type: 'results',
      headline: 'Measurable Outcomes & Business Performance',
      outcomes: [
        'Sub-second page transitions across global regions',
        'Streamlined merchant onboarding from 4 days to 15 minutes',
        '100% responsive experience across mobile, tablet, and 4K displays',
        '99 Lighthouse score rating on Web Vitals',
      ],
      metrics: [
        { value: '+42%', label: 'Conversion Rate', detail: 'Increased demo requests in first 30 days' },
        { value: '3x', label: 'Page Speed', detail: 'Average load time reduced from 2.1s to 0.7s' },
        { value: '99', label: 'Lighthouse Score', detail: 'Performance & Accessibility rating' },
        { value: '12w', label: 'Delivery Time', detail: 'From strategy concept to production release' },
      ],
    },
    {
      type: 'quote',
      quote: 'Working with NavYug felt like having an in-house elite product team. Pure craftsmanship and sub-second execution.',
      author: 'Elena Rostova',
      role: 'Founder & CEO at PayAtom',
    },
  ],
  nextProject: {
    title: 'Maison Elara',
    category: 'Boutique Fashion',
    slug: 'maison-elara',
    coverImage: '/images/project-restaurant.jpg',
  },
  prevProject: {
    title: 'Form Studio',
    category: 'Architecture & Design',
    slug: 'form-studio',
    coverImage: '/images/project-architecture.jpg',
  },
};
