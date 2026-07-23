import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';

export const metadata: Metadata = {
  title: {
    default: 'CodeCanva — Websites, Branding & AI',
    template: '%s | CodeCanva',
  },
  description:
    'CodeCanva is a creative studio building websites, brand identities, and AI tools for growing businesses.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
