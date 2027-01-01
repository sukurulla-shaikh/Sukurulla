import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';

const inter = Inter({ subsets: ['latin'] });
const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (productionDomain ? `https://${productionDomain}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Sukurulla Shaikh | Senior Software Developer',
    template: '%s | Sukurulla Shaikh',
  },
  description:
    'Sukurulla Shaikh is a Senior Software Developer in Navi Mumbai, building .NET applications, AI solutions, ERP and CRM platforms, and enterprise software.',
  keywords: [
    'Sukurulla Shaikh',
    'Senior Software Developer',
    '.NET Developer',
    'AI application development',
    'ERP developer',
    'CRM developer',
    'Navi Mumbai software developer',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    title: 'Sukurulla Shaikh | Senior Software Developer',
    description:
      'Senior Software Developer in Navi Mumbai specializing in .NET, AI, ERP, CRM, and enterprise applications.',
    siteName: 'Sukurulla Shaikh Portfolio',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary',
    title: 'Sukurulla Shaikh | Senior Software Developer',
    description:
      'Senior Software Developer in Navi Mumbai specializing in .NET, AI, ERP, CRM, and enterprise applications.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
