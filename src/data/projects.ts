export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
  href: string;
}

export const projects: Project[] = [
  {
    id: "payatom",
    number: "01",
    title: "PayAtom",
    category: "Fintech Platform",
    year: "2025",
    subtitle: "Next-gen payment infrastructure & global banking OS",
    description: "Helping thousands of users and enterprise platforms manage multi-currency transactions and global payouts securely with sub-second latency.",
    tags: ["Web Platform", "Dashboard", "Mobile App", "Branding"],
    image: "/images/project-boutique.jpg",
    href: "/work/payatom",
  },
  {
    id: "maison-elara",
    number: "02",
    title: "Maison Elara",
    category: "Boutique Fashion",
    year: "2024",
    subtitle: "Elevating boutique fashion with pure digital aesthetics",
    description: "A clean, typography-led digital flagship designed to mirror the physical atelier's calm, curated luxury atmosphere.",
    tags: ["Digital Flagship", "E-Commerce", "Art Direction", "Identity"],
    image: "/images/project-restaurant.jpg",
    href: "/work/maison-elara",
  },
  {
    id: "lumiere-jewels",
    number: "03",
    title: "Lumière Jewels",
    category: "High Jewelry",
    year: "2024",
    subtitle: "Cinematic, slow-paced showcase for high-end ornaments",
    description: "A luxury digital presentation using dark mode elegance and macro camera details to elevate fine jewelry craft.",
    tags: ["3D Experience", "Showcase", "E-Commerce", "Web GL"],
    image: "/images/project-jewelry.jpg",
    href: "/work/lumiere-jewels",
  },
  {
    id: "nexus-centre",
    number: "04",
    title: "Nexus Centre",
    category: "Shopping Mall",
    year: "2024",
    subtitle: "A modern, bold architectural identity and interactive directory",
    description: "Bold typography, interactive spatial directories, and digital signage systems for a premier lifestyle destination.",
    tags: ["Spatial Web", "Wayfinding", "Interactive Directory"],
    image: "/images/project-mall.jpg",
    href: "/work/nexus-centre",
  },
  {
    id: "form-studio",
    number: "05",
    title: "Form Studio",
    category: "Architecture & Design",
    year: "2024",
    subtitle: "Minimalist portfolio showcasing spatial sculpture and form",
    description: "A visual archive focusing on space, light, and natural materials for an award-winning international architecture practice.",
    tags: ["Spatial Web", "Portfolio", "Minimalist CMS"],
    image: "/images/project-architecture.jpg",
    href: "/work/form-studio",
  },
];

export default projects;
