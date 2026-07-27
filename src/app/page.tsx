import type { Metadata } from 'next';
import Scene from '@/motion/scene/Scene';
import Hero from '@/components/home/Hero/Hero';
import Work from '@/components/home/Work/Work';
import Capabilities from '@/components/home/Capabilities/Capabilities';
import Process from '@/components/home/Process/Process';
import Philosophy from '@/components/home/Philosophy/Philosophy';
import Testimonials from '@/components/home/Testimonials/Testimonials';
import Contact from '@/components/home/Contact/Contact';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'NavYug — Websites, Branding & AI for Growing Businesses',
  description: 'We build digital flagships, visual identities, and clean AI integrations that solve real business problems.',
};

export default function Home() {
  return (
    <main style={{ overflowX: 'clip' }}>
      <Scene>
        {/* Moment 1: Hero */}
        <Hero />

        {/* Moment 2: Selected Work Showcase */}
        <Work />

        {/* Moment 3: Capabilities (What We Build) */}
        <Capabilities />

        {/* Moment 4: Process (How We Work Timeline) */}
        <Process />

        {/* Moment 5: About & Philosophy */}
        <Philosophy />

        {/* Moment 6: Endorsements / Testimonials */}
        <Testimonials />

        {/* Moment 7: Contact Finale */}
        <Contact />

        {/* Shared Footer */}
        <Footer />
      </Scene>
    </main>
  );
}
