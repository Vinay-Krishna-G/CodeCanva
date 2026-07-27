import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { allCaseStudies, getCaseStudyBySlug } from '@/content/projects';
import CaseStudyLayout from '@/components/work/CaseStudyLayout';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allCaseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const study = getCaseStudyBySlug(resolvedParams.slug);

  if (!study) {
    return {
      title: 'Project Not Found — NavYug',
    };
  }

  return {
    title: `${study.hero.title} — NavYug Case Study`,
    description: study.hero.tagline,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const resolvedParams = await params;
  const study = getCaseStudyBySlug(resolvedParams.slug);

  if (!study) {
    notFound();
  }

  return <CaseStudyLayout data={study} />;
}
