import type { Metadata } from 'next';
import './globals.css';
import './editorial.css';
import Nav from '@/components/Nav';
import LenisProvider from '@/components/LenisProvider';
import MotionProvider from '@/motion/providers/MotionProvider';

export const metadata: Metadata = {
  metadataBase: new URL('https://codecanva.com'),
  title: {
    default: 'NavYug — Websites, Branding & AI',
    template: '%s | NavYug',
  },
  description: 'Bespoke websites, clean brand identities, and custom AI tools engineered for growing brands.',
  openGraph: {
    title: 'NavYug — Websites, Branding & AI',
    description: 'Bespoke websites, clean brand identities, and custom AI tools engineered for growing brands.',
    url: 'https://codecanva.com',
    siteName: 'NavYug',
    images: [
      {
        url: '/brand/logo.svg',
        width: 220,
        height: 48,
        alt: 'NavYug Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NavYug — Websites, Branding & AI',
    description: 'Bespoke websites, clean brand identities, and custom AI tools engineered for growing brands.',
    images: ['/brand/logo.svg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (() => {
                const saved = localStorage.getItem('theme');
                const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                document.documentElement.setAttribute('data-theme', saved || (dark ? 'dark' : 'light'));
              })();
            `,
          }}
        />
      </head>
      <body>
        <MotionProvider>
          <LenisProvider>
            <Nav />
            {children}
          </LenisProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
