import type { Metadata } from 'next';
import { ArrangementsPage } from '@/views/ArrangementsPage';

export const metadata: Metadata = {
  title: 'Payments & arrangements – Lionheart',
};

export default function Page() {
  return <ArrangementsPage />;
}
