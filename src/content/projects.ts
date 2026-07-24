export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  tagline: string;
  layout: 'asymmetric' | 'offset' | 'cinematic' | 'pair';
  image: string;
  accent?: string;
  story?: string;
  href: string;
}

export const projects: Project[] = [
  {
    id: "maison-elara",
    title: "Maison Elara",
    category: "Boutique Fashion",
    year: "2024",
    tagline: "Elevating boutique fashion with pure digital aesthetics.",
    layout: "asymmetric",
    image: "/images/project-boutique.jpg",
    href: "/work/maison-elara",
    story: "A clean, typography-led digital flagship designed to mirror the physical store's calm, curated atmosphere."
  },
  {
    id: "ember-oak",
    title: "Ember & Oak",
    category: "Restaurant",
    year: "2024",
    tagline: "A moody digital experience for a fire-inspired wood-fired steakhouse.",
    layout: "offset",
    image: "/images/project-restaurant.jpg",
    href: "/work/ember-oak",
    story: "Rich editorial layouts, custom reservation flows, and cinematic dining room photography."
  },
  {
    id: "lumiere-jewels",
    title: "Lumière Jewels",
    category: "Jewelry",
    year: "2024",
    tagline: "Cinematic, slow-paced showcase for high-end luxury ornaments.",
    layout: "cinematic",
    image: "/images/project-jewelry.jpg",
    href: "/work/lumiere-jewels",
    story: "A luxury digital presentation using dark mode elegance and macro details to elevate fine jewelry craft."
  },
  {
    id: "nexus-centre",
    title: "Nexus Centre",
    category: "Shopping Mall",
    year: "2024",
    tagline: "A modern, bold architectural identity and interactive directory.",
    layout: "pair",
    image: "/images/project-mall.jpg",
    href: "/work/nexus-centre",
    story: "Bold typography, interactive spatial directories, and modern lifestyle content."
  },
  {
    id: "form-studio",
    title: "Form Studio",
    category: "Architecture",
    year: "2023",
    tagline: "Minimalist portfolio showcasing spatial sculpture and form.",
    layout: "pair",
    image: "/images/project-architecture.jpg",
    href: "/work/form-studio",
    story: "A visual archive focusing on space, light, and natural materials for a award-winning practice."
  }
];

export default projects;
