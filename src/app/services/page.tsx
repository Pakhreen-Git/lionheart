import type { Metadata } from 'next';
import { ServicesPage } from '@/views/ServicesPage';

export const metadata: Metadata = {
  title: 'Services – Lionheart',
};

export default function Page() {
  return <ServicesPage />;
}
