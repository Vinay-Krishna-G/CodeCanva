import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'CodeCanva Creative Studio',
    short_name: 'CodeCanva',
    description: 'We design and engineer premium websites and brand identities for growing businesses.',
    start_url: '/',
    display: 'standalone',
    background_color: '#faf8f5',
    theme_color: '#0f0f0f',
    icons: [
      {
        src: '/brand/mark.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
