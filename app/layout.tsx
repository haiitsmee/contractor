import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AOSInit from '@/components/AOSInit';

export const metadata: Metadata = {
  title: 'Razen Construction',
  description: 'Razen Construction hadir sebagai solusi terpercaya di Yogyakarta untuk jasa bangun baru, renovasi, hingga desain interior dengan standar kualitas terbaik dan biaya transparan.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-white font-sans text-stone-900">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <AOSInit />
      </body>
    </html>
  );
}