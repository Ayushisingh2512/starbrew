import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Starbrew – AI Rebranding of Starbucks',
  description:
    'Starbrew is a modern rebranding of Starbucks, powered by AI and crafted with flavor. Built using Next.js and Tailwind CSS.',
  keywords: 'Starbucks, Starbrew, Coffee, AI Branding, Next.js, Tailwind CSS',
  author: 'Ayushi Singh',
  openGraph: {
    title: 'Starbrew – AI Rebranding of Starbucks',
    description:
      'Starbrew is a modern rebranding of Starbucks, powered by AI and crafted with flavor.',
    url: 'https://starbrew.vercel.app',
    siteName: 'Starbrew',
    images: [
      {
        url: '/starbrew-logo.png',
        width: 1200,
        height: 630,
        alt: 'Starbrew Logo',
      },
    ],
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head />
      <body className={inter.className}>{children}</body>
    </html>
  );
}