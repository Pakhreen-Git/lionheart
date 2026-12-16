import type { Metadata } from 'next';
import React from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Providers } from '@/components/Providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Lionheart — Protection, Recovery, Investigations & Executive Transport Auckland',
  description:
    'Licensed protection, asset recovery, private investigations and executive transport across Auckland. One licensed Auckland team, led by a former NZ Police officer.',
  openGraph: {
    title: 'Lionheart Group New Zealand',
    description:
      'Licensed protection, asset recovery, private investigations and executive transport across Auckland. Part of Lionheart Group NZ Limited.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: '/assets/lionheart/lionheart-logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NZ">
      <head>
        <link
          rel="preload"
          as="image"
          href="/assets/animate-vid/hero-poster.webp"
          type="image/webp"
          fetchPriority="high"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Saira:wdth,wght@100..125,400..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0A0A0B] text-white antialiased">
        <Providers>
          <div className="min-h-screen flex flex-col bg-[#0A0A0B] text-white">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
