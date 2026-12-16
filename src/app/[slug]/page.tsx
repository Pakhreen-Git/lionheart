import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DIVISIONS, SERVICES } from '@/data/siteData';
import { DivisionPage } from '@/views/DivisionPage';
import { ServiceDetailPage } from '@/views/ServiceDetailPage';

interface SlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [
    ...DIVISIONS.map((d) => ({ slug: d.slug })),
    ...SERVICES.map((s) => ({ slug: s.slug })),
  ];
}

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;

  const division = DIVISIONS.find((d) => d.slug === slug);
  if (division) {
    return {
      title: `${division.name} – Lionheart`,
      description: division.lead,
    };
  }

  const service = SERVICES.find((s) => s.slug === slug);
  if (service) {
    return {
      title: `${service.shortTitle} – Lionheart`,
      description: service.lead,
    };
  }

  return {};
}

export default async function SlugPage({ params }: SlugPageProps) {
  const { slug } = await params;

  const division = DIVISIONS.find((d) => d.slug === slug);
  if (division) {
    return <DivisionPage division={division} />;
  }

  const service = SERVICES.find((s) => s.slug === slug);
  if (service) {
    return <ServiceDetailPage service={service} />;
  }

  notFound();
}
