import type { Metadata } from 'next';
import ScrollInitializer from '@/components/home/ScrollInitializer';
import Hero from '@/components/home/Hero/Hero';
import Work from '@/components/home/Work/Work';
import Capabilities from '@/components/home/Capabilities/Capabilities';
import Philosophy from '@/components/home/Philosophy/Philosophy';
import Contact from '@/components/home/Contact/Contact';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'CodeCanva — Websites, Branding & AI for Growing Businesses',
  description: 'We build digital flagships, visual identities, and clean AI integrations that solve real business problems, not design trends.',
};

export default function Home() {
  return (
    <main style={{ overflowX: 'hidden' }}>
      {/* Client-side Lenis Smooth Scrolling Initializer */}
      <ScrollInitializer />

      {/* Moment 1: Arrival (~120vh) */}
      <Hero />

      {/* Moment 2: Selected Work Exhibition Gallery (~250vh weight) */}
      <Work />

      {/* Moment 3: Capabilities Text-Driven Interface (~100vh) */}
      <Capabilities />

      {/* Moment 4: Philosophy Magazine Spread (~100vh) */}
      <Philosophy />

      {/* Moment 5: Contact Finale (~120vh) */}
      <Contact />

      {/* shared page footer */}
      <Footer />
    </main>
  );
}
