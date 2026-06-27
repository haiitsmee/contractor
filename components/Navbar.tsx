'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-4 inset-x-0 flex justify-center z-50 w-full text-sm">
      <nav className="relative w-full max-w-2xl bg-white/80 backdrop-blur-md border border-stone-200 rounded-[24px] mx-2 flex flex-wrap md:flex-nowrap items-center justify-between p-2 ps-4 md:py-0 sm:mx-auto shadow-sm overflow-hidden">
        
        {/* Logo - kiri */}
        <div className="flex items-center">
          <Link className="flex-none rounded-md text-xl inline-block font-semibold focus:outline-none focus:opacity-80" href="/" aria-label="Razen">
            <svg className="h-6 md:h-8 w-auto" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="20" width="12" height="40" rx="1" fill="#44403c"/>
              <rect x="20" y="0" width="12" height="60" rx="1" fill="#44403c"/>
              <rect x="40" y="10" width="12" height="50" rx="1" fill="#44403c"/>
            </svg>
          </Link>
        </div>

        {/* Menu tengah - hidden di mobile, muncul di desktop */}
        <div className="hidden md:flex md:items-center md:gap-6 md:order-2 flex-1 justify-center">
          <Link className="py-3 md:py-4 px-1 text-stone-500 hover:text-stone-800 transition-all font-medium" href="/#home">Beranda</Link>
          <Link className="py-3 md:py-4 px-1 text-stone-500 hover:text-stone-800 transition-all font-medium" href="/#layanan">Layanan</Link>
          <Link className="py-3 md:py-4 px-1 text-stone-500 hover:text-stone-800 transition-all font-medium" href="/#proyek">Hasil Kerja</Link>
          <Link className="py-3 md:py-4 px-1 text-stone-500 hover:text-stone-800 transition-all font-medium" href="/#testimoni">Kata Pelanggan</Link>
        </div>

        {/* Tombol kanan */}
        <div className="flex items-center gap-2 md:order-4">
          <a 
            className="py-2 px-4 inline-flex items-center gap-x-2 text-sm font-semibold rounded-full bg-stone-800 text-white hover:bg-stone-700 transition-all focus:outline-none" 
            href="https://wa.me/6282299449494" 
            target="_blank"
            rel="noopener noreferrer"
          >
            Hubungi Kami
          </a>

          {/* Hamburger menu - mobile */}
          <div className="md:hidden">
            <button 
              type="button" 
              onClick={() => setIsOpen(!isOpen)}
              className="flex justify-center items-center size-9 bg-white border border-stone-200 text-stone-500 rounded-full hover:bg-stone-50 focus:outline-none"
              aria-label="Toggle navigation"
            >
              <svg className={`${isOpen ? 'hidden' : 'block'} shrink-0 size-4`} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" x2="21" y1="6" y2="6"/>
                <line x1="3" x2="21" y1="12" y2="12"/>
                <line x1="3" x2="21" y1="18" y2="18"/>
              </svg>
              <svg className={`${isOpen ? 'block' : 'hidden'} shrink-0 size-4`} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18"/>
                <path d="m6 6 12 12"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Menu dropdown - mobile */}
        <div className={`${isOpen ? 'block' : 'hidden'} overflow-hidden transition-all duration-300 basis-full grow md:hidden w-full order-3`}>
          <div className="flex flex-col gap-2 mt-3 py-2 border-t border-stone-100">
            <Link className="py-2 px-3 text-stone-500 hover:text-stone-800 hover:bg-stone-50 rounded-xl transition-all font-medium" href="/#home" onClick={() => setIsOpen(false)}>Beranda</Link>
            <Link className="py-2 px-3 text-stone-500 hover:text-stone-800 hover:bg-stone-50 rounded-xl transition-all font-medium" href="/#layanan" onClick={() => setIsOpen(false)}>Layanan</Link>
            <Link className="py-2 px-3 text-stone-500 hover:text-stone-800 hover:bg-stone-50 rounded-xl transition-all font-medium" href="/#proyek" onClick={() => setIsOpen(false)}>Hasil Kerja</Link>
            <Link className="py-2 px-3 text-stone-500 hover:text-stone-800 hover:bg-stone-50 rounded-xl transition-all font-medium" href="/#testimoni" onClick={() => setIsOpen(false)}>Kata Pelanggan</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}