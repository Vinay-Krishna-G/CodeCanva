export interface Service {
  num: string;
  name: string;
  subtitle: string;
  body: string;
  description: string;
  tech: string[];
  image: string;
}

export const services: Service[] = [
  {
    num: '01',
    name: 'Web Platforms',
    subtitle: 'Digital Flagships & Performance Web Applications',
    body: 'Custom websites and web applications built from scratch — fast, accessible, and conversion-focused. Zero templates. Every pixel and micro-interaction art-directed.',
    description: 'We craft high-performance websites and web applications that combine editorial design, seamless interactions, and engineering excellence. Built to convert visitors into customers while remaining fast, accessible, and scalable.',
    tech: ['Next.js', 'React', 'TypeScript', 'Node.js', 'WebGL'],
    image: '/editorial/cap-web-platforms.png',
  },
  {
    num: '02',
    name: 'AI Products',
    subtitle: 'Intelligent Workflows & Custom Models',
    body: 'Embed bespoke AI capabilities directly into your software — from contextual RAG pipelines and custom LLM agents to automated content engines that scale operations.',
    description: 'We embed intelligent capabilities directly into your product — from contextual search and custom LLM agents to automated content engines. Designed for teams who need AI that works quietly behind the interface, not as a gimmick.',
    tech: ['Python', 'LangChain', 'OpenAI API', 'Vector DBs', 'PyTorch'],
    image: '/editorial/cap-ai-products.png',
  },
  {
    num: '03',
    name: 'Brand Systems',
    subtitle: 'Visual Identity & Digital Design Systems',
    body: 'Art-directed visual identities built to endure across digital and physical touchpoints. Complete with typography, color tokens, and comprehensive component systems.',
    description: 'We create visual identities that endure across every touchpoint — from logomarks and typography pairings to complete design systems with color tokens and component libraries. For brands that want to be recognised, not just seen.',
    tech: ['Figma', 'Design Tokens', 'Type Design', 'Art Direction'],
    image: '/editorial/cap-brand-systems.png',
  },
  {
    num: '04',
    name: 'Automation',
    subtitle: 'End-to-End Business Operations & Integration',
    body: 'Eliminate repetitive manual overhead with seamless background pipelines. Connecting CRMs, payment gateways, and data processing tools into automated engines.',
    description: 'We eliminate repetitive manual work by connecting your CRMs, payment gateways, and data tools into seamless automated pipelines. Built for operations teams who need reliability without babysitting.',
    tech: ['REST / GraphQL', 'Webhooks', 'Serverless', 'PostgreSQL', 'Docker'],
    image: '/editorial/cap-automation.png',
  },
  {
    num: '05',
    name: 'Commerce',
    subtitle: 'Bespoke E-Commerce & Subscription Engines',
    body: 'High-converting luxury and boutique storefronts optimized for sub-second page loads, custom checkout flows, and seamless global multi-currency transactions.',
    description: 'We build luxury and boutique storefronts that convert. Sub-second load times, custom checkout flows, and seamless multi-currency transactions — for brands where the buying experience is part of the product.',
    tech: ['Shopify Headless', 'Stripe', 'Tailwind/CSS', 'Payload CMS'],
    image: '/editorial/cap-commerce.png',
  },
  {
    num: '06',
    name: 'Internal Tools',
    subtitle: 'Custom Executive Dashboards & Operational Portals',
    body: 'Tailored administrative interfaces and real-time dashboards designed to give leadership and product teams complete visibility and operational speed.',
    description: 'We design tailored admin interfaces and real-time dashboards that give leadership teams complete visibility. Built for organisations where data-driven decisions require fast, clear, and trustworthy tooling.',
    tech: ['React Query', 'Chart.js', 'Tailwind', 'Realtime Sockets'],
    image: '/editorial/cap-internal-tools.png',
  },
];

export default services;
