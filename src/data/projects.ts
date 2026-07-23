export interface Project {
  title: string;
  category: string;
  image: string;
  href: string;
}

const projects: Project[] = [
  {
    title: "Maison Elara",
    category: "Boutique Fashion",
    image: "/images/project-boutique.jpg",
    href: "/work/maison-elara",
  },
  {
    title: "Ember & Oak",
    category: "Restaurant",
    image: "/images/project-restaurant.jpg",
    href: "/work/ember-oak",
  },
  {
    title: "Lumière Jewels",
    category: "Jewelry",
    image: "/images/project-jewelry.jpg",
    href: "/work/lumiere-jewels",
  },
  {
    title: "Nexus Centre",
    category: "Shopping Mall",
    image: "/images/project-mall.jpg",
    href: "/work/nexus-centre",
  },
  {
    title: "Form Studio",
    category: "Architecture",
    image: "/images/project-architecture.jpg",
    href: "/work/form-studio",
  },
];

export default projects;
