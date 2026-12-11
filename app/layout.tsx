import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['600', '700', '800', '900'],
});

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Nasi Kepal Nusantara — Katalog Produk UMKM',
  description: 'Nasi kepal hangat dengan isian melimpah tepat di bagian tengah tanpa rumput laut.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${playfair.variable} ${jakartaSans.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#f5ead8] text-[#1f3b60]">
        {children}
      </body>
    </html>
  );
}