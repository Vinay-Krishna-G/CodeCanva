export interface StudioObjectData {
  id: string;
  title: string;
  description: string;
  objectType: 'browser' | 'figma' | 'analytics' | 'mobile' | 'ai';
  initialX: number;
  initialY: number;
}

export const STUDIO_OBJECTS: StudioObjectData[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Bespoke high-performance engineering using Next.js & React.',
    objectType: 'browser',
    initialX: 20,
    initialY: 30
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'Elegant, premium interface workflows designed in Figma.',
    objectType: 'figma',
    initialX: 60,
    initialY: 25
  }
];
