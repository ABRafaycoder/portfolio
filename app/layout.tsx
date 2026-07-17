import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://abdulrafayrizwan.com'),
  title: 'Abdul Rafay Rizwan — Full Stack Developer & Designer',
  description:
    'Full Stack Web Developer, App Developer, and Graphic Designer crafting premium digital experiences. 2+ years building for international clients.',
  keywords: [
    'Abdul Rafay Rizwan',
    'Full Stack Developer',
    'App Developer',
    'Graphic Designer',
    'Digital Marketing',
    'React',
    'Next.js',
    'SZABIST',
  ],
  authors: [{ name: 'Abdul Rafay Rizwan' }],
  creator: 'Abdul Rafay Rizwan',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Abdul Rafay Rizwan — Full Stack Developer & Designer',
    description:
      'Full Stack Web Developer, App Developer, and Graphic Designer crafting premium digital experiences.',
    siteName: 'Abdul Rafay Rizwan',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdul Rafay Rizwan — Full Stack Developer & Designer',
    description:
      'Full Stack Web Developer, App Developer, and Graphic Designer crafting premium digital experiences.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
