import type { Metadata } from 'next';
import { CareersPage } from '@/views/CareersPage';

export const metadata: Metadata = {
  title: 'Careers – Lionheart',
};

export default function Page() {
  return <CareersPage />;
}
