import type { Metadata } from 'next';
import { allCaseStudies } from '@/content/projects';
import WorkCatalog from './WorkCatalog';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Selected Work & Solutions Catalog — NavYug',
  description: 'A catalog of websites, AI products, and digital experiences designed to solve real business problems.',
};

export default function WorkIndexPage() {
  return (
    <main className="work-index-page">
      <div className="work-index-page__inner">
        
        {/* Solution Catalog Hero Header */}
        <header className="work-index-header">
          <div className="work-index-header__top">
            <span className="label">Catalog of Solutions</span>
            <span className="label">5 Case Studies</span>
          </div>
          <h1 className="work-index-header__heading">
            Selected <br />
            Work.
          </h1>
          <p className="work-index-header__intro">
            A collection of websites, AI products and digital experiences designed to solve real business problems.
          </p>
        </header>

        {/* Solution Catalog (Interactive Filter & Story Cards) */}
        <WorkCatalog projects={allCaseStudies} />

      </div>

      <Footer />
    </main>
  );
}
