import type { Metadata } from 'next';
import { HomePage } from '@/views/HomePage';

export const metadata: Metadata = {
  title: 'Lionheart — Protection, Recovery, Investigations & Executive Transport Auckland',
};

export default function Page() {
  return <HomePage />;
}
