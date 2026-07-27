export interface MetricItem {
  value: string;
  label: string;
  detail?: string;
}

export interface GalleryItem {
  type: 'large' | 'pair' | 'full' | 'mockup';
  image: string;
  image2?: string;
  caption?: string;
}

export interface TechCategory {
  category: string;
  items: string[];
}

export type CaseStudySection =
  | {
      type: 'hero';
      title: string;
      category: string;
      tagline: string;
      role: string;
      duration: string;
      industry: string;
      coverImage: string;
    }
  | {
      type: 'snapshot';
      client: string;
      industry: string;
      services: string[];
      timeline: string;
      platform: string;
      liveUrl?: string;
    }
  | {
      type: 'problem';
      headline: string;
      description: string[];
    }
  | {
      type: 'goals';
      title?: string;
      goals: string[];
    }
  | {
      type: 'design_exploration';
      headline: string;
      steps: { phase: string; title: string; desc: string }[];
    }
  | {
      type: 'final_product';
      headline: string;
      screens: { label: string; image: string; caption?: string }[];
    }
  | {
      type: 'tech_stack';
      categories: TechCategory[];
    }
  | {
      type: 'results';
      headline: string;
      outcomes: string[];
      metrics?: MetricItem[];
    }
  | {
      type: 'quote';
      quote: string;
      author: string;
      role: string;
    }
  | {
      type: 'gallery';
      items: GalleryItem[];
    };

export interface CaseStudyData {
  slug: string;
  number: string;
  projectType: 'Client Flagship' | 'Concept Exploration';
  icon: string;
  filterCategory: 'websites' | 'ai' | 'commerce' | 'retail' | 'architecture';
  businessProblem: string;
  industry: string;
  techStack: string[];
  hero: {
    title: string;
    category: string;
    year: string;
    tagline: string;
    coverImage: string;
  };
  overview: {
    client: string;
    role: string;
    duration: string;
    liveUrl?: string;
    summary: string;
  };
  sections: CaseStudySection[];
  nextProject: {
    title: string;
    category: string;
    slug: string;
    coverImage: string;
  };
  prevProject: {
    title: string;
    category: string;
    slug: string;
    coverImage?: string;
  };
}
