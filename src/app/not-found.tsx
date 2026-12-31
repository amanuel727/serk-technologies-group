import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getThemeSettings } from '@/lib/db';

export const metadata: Metadata = { title: 'Page Not Found | SERK Technologies Group' };

export default async function NotFound() {
  const theme = await getThemeSettings();

  return (
    <div className="serk-public-app flex flex-col min-h-screen bg-[#070707]">
      <link rel="stylesheet" href="/wp-content/themes/royal-elementor-kit/serk-cursor-motion.css" />
      <Header theme={theme} />
      <main id="main-content" className="flex-1 flex flex-col justify-center px-6 md:px-[5vw] py-24 text-white">
        <p className="text-sm font-semibold text-[#E3AB72]">404</p>
        <h1 className="mt-4 text-5xl md:text-7xl font-medium tracking-tight" style={{ color: '#FFFFFF' }}>
          Page not found
        </h1>
        <p className="mt-6 max-w-lg text-lg text-white/75">
          The page may have moved, or the address may be mistyped.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-[#111111]">
            Back to home
          </Link>
          <Link href="/products/" className="rounded-full border border-white/40 px-6 py-3 text-sm font-medium text-white">
            Browse products
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
