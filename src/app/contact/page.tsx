import type { Metadata } from 'next';
import { ContactPage } from '@/views/ContactPage';

export const metadata: Metadata = {
  title: 'Get a quote – Lionheart',
};

export default function Page() {
  return <ContactPage />;
}
