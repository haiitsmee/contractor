'use client';

import { portfolios } from '@/lib/data';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function PortfolioDetail() {
  const params = useParams();
  const slug = params.slug as string;
  
  // Cari project berdasarkan slug
  const project = portfolios.find((p) => p.slug === slug);

  // Jika tidak ditemukan
  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-stone-800 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-stone-600 mb-6">Proyek Tidak Ditemukan</h2>
          <p className="text-stone-500 mb-8">Maaf, proyek yang Anda cari tidak tersedia.</p>
          <Link 
            href="/portfolio" 
            className="inline-flex items-center gap-x-2 bg-stone-800 text-white font-bold py-3 px-6 rounded-xl hover:bg-stone-700 transition-all"
          >
            Kembali ke Portofolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-stone-500 mb-12 px-1">
          <Link href="/" className="hover:text-stone-800 transition-colors">Beranda</Link>
          <span className="text-stone-300">/</span>
          <Link href="/portfolio" className="hover:text-stone-800 transition-colors">Portofolio</Link>
          <span className="text-stone-300">/</span>
          <span className="text-stone-800 font-semibold truncate">{project.title}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 items-start">
          
          {/* Sidebar Informasi */}
          <div className="lg:sticky lg:top-28 space-y-10 order-2 lg:order-1">
            <div>
              <span style={{ color: 'var(--color-cashmere)' }} className="inline-block text-xs font-bold uppercase tracking-widest mb-2">
                {project.category}
              </span>
              <h1 className="text-4xl font-bold text-stone-800 leading-tight mb-4">
                {project.title}
              </h1>
              <p className="text-stone-600 leading-relaxed text-lg">
                {project.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-stone-100">
              <div>
                <p className="text-xs text-stone-400 uppercase font-bold tracking-tighter mb-1">Lokasi</p>
                <p className="text-stone-800 font-medium">{project.location}</p>
              </div>
              <div>
                <p className="text-xs text-stone-400 uppercase font-bold tracking-tighter mb-1">Tahun Selesai</p>
                <p className="text-stone-800 font-medium">{project.year}</p>
              </div>
              <div>
                <p className="text-xs text-stone-400 uppercase font-bold tracking-tighter mb-1">Klien</p>
                <p className="text-stone-800 font-medium">{project.client_name || 'Privat'}</p>
              </div>
              <div>
                <p className="text-xs text-stone-400 uppercase font-bold tracking-tighter mb-1">Status</p>
                <p className="text-stone-800 font-medium italic">Selesai Terverifikasi</p>
              </div>
            </div>

            <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100 shadow-sm">
              <h4 className="font-bold text-stone-800 mb-4 flex items-center gap-2">
                <svg className="size-5 text-stone-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Spesifikasi Utama:
              </h4>
              <ul className="space-y-3 text-sm text-stone-600">
                {project.specifications.map((spec, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span style={{ backgroundColor: 'var(--color-cashmere)' }} className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"></span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <a 
                href={`https://wa.me/6282299449494?text=Halo Razen, saya tertarik dengan proyek ${project.title}`}
                className="w-full inline-flex justify-center items-center gap-x-3 text-center bg-stone-800 hover:bg-stone-900 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Tanya Proyek Serupa
              </a>
            </div>
          </div>

          {/* Galeri */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            {project.gallery && project.gallery.length > 0 ? (
              <div className="space-y-4">
                <div className="w-full h-[400px] sm:h-[500px] lg:h-[650px] rounded-[2.5rem] overflow-hidden shadow-2xl">
                  <img 
                    src={project.gallery[0]} 
                    alt={project.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {project.gallery.slice(1, 4).map((image, index) => (
                    <div key={index} className="h-[100px] sm:h-[150px] rounded-xl overflow-hidden shadow-md">
                      <img 
                        src={image} 
                        alt={`${project.title} - ${index + 2}`} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="w-full h-[650px] rounded-[2.5rem] overflow-hidden shadow-2xl">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100">
                <span className="block text-stone-400 text-xs font-bold uppercase mb-1">Kualitas Material</span>
                <p className="text-stone-800 text-sm font-medium">Standar SNI & Premium</p>
              </div>
              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100">
                <span className="block text-stone-400 text-xs font-bold uppercase mb-1">Pengerjaan</span>
                <p className="text-stone-800 text-sm font-medium">Tim Ahli Razen</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}