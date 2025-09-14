import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

// Force dynamic rendering to avoid WagmiProvider issues during static generation
export const dynamic = 'force-dynamic';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ChronoSculpt - AR Statue Placement',
  description: 'Place and personalize AR statues tied to real-world locations',
  keywords: ['AR', 'statues', 'location-based', 'Base', 'MiniApp'],
  openGraph: {
    title: 'ChronoSculpt',
    description: 'Place and personalize AR statues tied to real-world locations',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen cyberpunk-bg`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
