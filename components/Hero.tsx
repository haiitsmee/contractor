'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1920',
      title: 'Wujudkan Hunian Impian dengan Presisi Tinggi',
      subtitle: 'Razen Construction Jogja',
      cta: 'Konsultasi Gratis',
      ctaLink: '#contact'
    },
    {
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1920',
      title: 'Ubah Rumah Lama Anda Menjadi Lebih Modern',
      subtitle: 'Renovasi Profesional',
      cta: 'Layanan Renovasi',
      ctaLink: '#layanan'
    },
    {
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1920',
      title: 'Struktur Kokoh dengan Material Standar SNI',
      subtitle: 'Material Berkualitas',
      cta: 'Tentang Kami',
      ctaLink: '#tentang'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <>
      <div id="home" className="relative overflow-hidden before:absolute before:top-0 before:start-1/2 before:bg-[url('https://preline.co/assets/svg/examples/polygon-bg-element.svg')] before:bg-no-repeat before:bg-top before:bg-cover before:size-full before:-z-1 before:transform before:-translate-x-1/2">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10">
          
          <div className="flex justify-center">
            <a className="inline-flex items-center gap-x-2 bg-white border border-stone-200 text-sm text-stone-800 p-1 ps-3 rounded-full transition hover:border-stone-300 focus:outline-hidden" href="#proyek">
              Lihat Proyek Terbaru Kami di 2026
              <span style={{ backgroundColor: 'var(--color-cashmere)' }} className="py-1.5 px-2.5 inline-flex justify-center items-center gap-x-2 rounded-full font-semibold text-sm text-stone-900">
                <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </span>
            </a>
          </div>

          <div className="mt-5 max-w-2xl text-center mx-auto">
            <h1 className="block font-bold text-stone-800 text-4xl md:text-5xl lg:text-6xl">
              Bangun Rumah Jadi
              <span style={{ color: 'var(--color-cashmere)' }} className="">Lebih Mudah</span>
            </h1>
          </div>

          <div className="mt-5 max-w-3xl text-center mx-auto">
            <p className="text-lg text-stone-600">Razen Construction hadir sebagai solusi terpercaya di Yogyakarta untuk jasa bangun baru, renovasi, hingga desain interior dengan standar kualitas terbaik dan biaya transparan.</p>
          </div>

          <div className="mt-8 gap-3 flex justify-center">
            <a 
              style={{ backgroundColor: 'var(--color-cashmere)' }} 
              className="inline-flex justify-center items-center gap-x-3 text-center border border-transparent text-stone-900 text-sm font-bold rounded-xl hover:brightness-95 transition focus:outline-hidden py-3 px-6 shadow-lg shadow-stone-200" 
              href="https://wa.me/yournumber"
            >
              Konsultasi Gratis
              <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </a>
            
            <a className="inline-flex items-center gap-x-2 text-sm font-semibold rounded-xl bg-white border border-stone-200 text-stone-800 shadow-sm hover:bg-stone-50 focus:outline-hidden py-3 px-6 transition" href="#proyek">
              Lihat Hasil Kerja
            </a>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-1.5 sm:gap-3">
            <div className="flex flex-wrap gap-1 sm:gap-3 items-center">
              <div className="flex -space-x-2">
                <span className="inline-block size-6 rounded-full ring-2 ring-white bg-stone-200"></span>
                <span className="inline-block size-6 rounded-full ring-2 ring-white bg-stone-300"></span>
                <span className="inline-block size-6 rounded-full ring-2 ring-white bg-stone-400"></span>
              </div>
              <span className="text-sm text-stone-600">Dipercaya oleh puluhan keluarga di Jogja</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-10">
        <div className="relative">
          <div className="relative overflow-hidden w-full h-[500px] md:h-[calc(100vh-106px)] bg-stone-100 rounded-3xl">
            <div className="relative w-full h-full flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
              {slides.map((slide, index) => (
                <div key={index} className="w-full h-full flex-shrink-0 flex flex-col bg-cover bg-center bg-no-repeat relative" style={{ backgroundImage: `url(${slide.image})` }}>
                  <div className="absolute inset-0 bg-black/40"></div>
                  <div className="mt-auto w-full md:max-w-2xl ps-5 pb-5 md:ps-10 md:pb-10 relative z-10">
                    <span className="block text-white/90 font-medium mb-2 uppercase tracking-widest text-sm">{slide.subtitle}</span>
                    <span className="block text-white text-2xl md:text-5xl font-bold leading-tight">{slide.title}</span>
                    <div className="mt-8 flex gap-3">
                      <a 
                        className="py-3 px-5 inline-flex items-center gap-x-2 text-sm font-semibold rounded-xl bg-stone-800 text-white hover:bg-stone-700 transition-all shadow-lg" 
                        href={slide.ctaLink}
                      >
                        {slide.cta}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
            className="absolute inset-y-0 start-0 inline-flex justify-center items-center w-14 h-full text-white/50 hover:text-white transition-colors z-20"
          >
            <svg className="size-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>

          <button 
            onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
            className="absolute inset-y-0 end-0 inline-flex justify-center items-center w-14 h-full text-white/50 hover:text-white transition-colors z-20"
          >
            <svg className="size-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}