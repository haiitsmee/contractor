'use client';

import { services } from '@/lib/data';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function ServiceDetail() {
  const params = useParams();
  const slug = params.slug as string;
  
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-stone-800 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-stone-600 mb-6">Layanan Tidak Ditemukan</h2>
          <p className="text-stone-500 mb-8">Maaf, layanan yang Anda cari tidak tersedia.</p>
          <Link 
            href="/#layanan" 
            className="inline-flex items-center gap-x-2 bg-stone-800 text-white font-bold py-3 px-6 rounded-xl hover:bg-stone-700 transition-all"
          >
            Kembali ke Layanan
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="py-24 md:py-32 bg-stone-50 overflow-hidden">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-stone-500 mb-12 px-1">
          <Link href="/" className="hover:text-stone-800 transition-colors">Beranda</Link>
          <span className="text-stone-300">/</span>
          <Link href="/#layanan" className="hover:text-stone-800 transition-colors">Layanan</Link>
          <span className="text-stone-300">/</span>
          <span className="text-stone-800 font-semibold truncate">{service.title}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Image Column - Sticky */}
          <div className="sticky top-28">
            <div className="bg-white p-4 rounded-[32px] shadow-2xl shadow-stone-100 border border-stone-100">
              <div className="relative rounded-[24px] overflow-hidden group">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-[350px] sm:h-[450px] lg:h-[550px] object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-10 text-white">
                  <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 text-stone-300">
                    {service.category_label || 'Layanan'}
                  </span>
                  <h2 className="text-3xl leading-tight">
                    {service.short_description}
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="space-y-12">
            <div className="space-y-4">
              <h1 className="text-5xl text-stone-800 leading-tight">
                {service.title}
              </h1>
              <p className="text-lg text-stone-600 leading-relaxed">
                {service.long_description}
              </p>
            </div>

            <div className="prose prose-stone max-w-none">
              <h3 className="text-2xl font-semibold text-stone-800">Kenapa Memilih Kami?</h3>
              <ul className="list-disc ps-5 space-y-3">
                {service.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>

              {service.testimonial_text && (
                <p className="mt-2 italic text-stone-600 bg-stone-100 p-6 rounded-2xl border-s-4 border-stone-400">
                  "{service.testimonial_text}" <br />
                  <span className="font-semibold text-stone-800 non-italic mt-2 block">
                    — {service.testimonial_author}
                  </span>
                </p>
              )}
            </div>

            <div className="pt-10 border-t border-stone-200">
              <a 
                href={`https://wa.me/6282299449494?text=Halo%20Razen,%20saya%20tertarik%20dengan%20${service.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-10 py-4 bg-stone-800 text-white rounded-full font-medium hover:bg-stone-700 transition-all w-full md:w-auto"
              >
                Hubungi Kami Sekarang
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}