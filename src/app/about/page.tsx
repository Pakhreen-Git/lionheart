import type { Metadata } from 'next';
import { AboutPage } from '@/views/AboutPage';

export const metadata: Metadata = {
  title: 'About – Lionheart',
};

export default function Page() {
  return <AboutPage />;
}
