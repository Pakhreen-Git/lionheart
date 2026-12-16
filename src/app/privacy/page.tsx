import type { Metadata } from 'next';
import { PrivacyPage } from '@/views/PrivacyPage';

export const metadata: Metadata = {
  title: 'Privacy – Lionheart',
};

export default function Page() {
  return <PrivacyPage />;
}
