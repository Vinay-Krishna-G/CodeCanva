import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    default: 'CodeCanva — Websites, Branding & AI Built to Grow Businesses',
    template: '%s | CodeCanva',
  },
  description:
    'CodeCanva is a creative studio building beautiful websites, brand identities, and AI-powered tools for businesses that want to grow.',
  openGraph: {
    siteName: 'CodeCanva',
    type: 'website',
  },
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
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
