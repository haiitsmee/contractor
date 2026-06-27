import Image from 'next/image';

export default function About() {
  return (
    <div id="tentang" className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      <div className="md:grid md:grid-cols-2 md:items-center md:gap-12 xl:gap-32">
        
        <div className="relative">
          <Image 
            className="rounded-3xl shadow-xl" 
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop" 
            alt="Proyek Bangunan Razen"
            width={1000}
            height={600}
          />
          
          <div className="absolute -bottom-6 -end-6 hidden sm:block">
            <div style={{ backgroundColor: 'var(--color-cashmere)' }} className="p-4 sm:p-5 rounded-2xl shadow-lg max-w-[200px]">
              <p className="text-stone-900 font-bold text-3xl">10+</p>
              <p className="text-stone-800 text-sm font-medium">Tahun pengalaman membangun di Yogyakarta</p>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-0">
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-2 md:space-y-4">
              <h2 style={{ color: 'var(--color-cashmere)' }} className="font-bold text-sm uppercase tracking-widest">
                Tentang Kami
              </h2>
              <h3 className="font-bold text-3xl lg:text-4xl text-stone-800 leading-tight">
                Membangun Masa Depan Yogyakarta Melalui Hunian Berkualitas
              </h3>
              <p className="text-stone-600 text-lg leading-relaxed">
                Razen Construction lahir dari semangat untuk menghadirkan hunian yang tidak hanya indah secara estetika, tetapi juga kokoh secara struktur. Kami percaya bahwa setiap rumah memiliki cerita, dan tugas kami adalah memastikan cerita Anda berdiri di atas pondasi yang tepat.
              </p>
            </div>

            <ul className="space-y-4">
              <li className="flex gap-x-3">
                <span className="size-6 mt-0.5 flex justify-center items-center rounded-full bg-stone-100 text-stone-800">
                  <svg className="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </span>
                <div className="grow">
                  <span className="text-stone-800 font-semibold">Integritas & Kejujuran:</span>
                  <p className="text-stone-600">Transparansi penuh dalam penggunaan material dan laporan biaya pembangunan.</p>
                </div>
              </li>

              <li className="flex gap-x-3">
                <span className="size-6 mt-0.5 flex justify-center items-center rounded-full bg-stone-100 text-stone-800">
                  <svg className="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </span>
                <div className="grow">
                  <span className="text-stone-800 font-semibold">Ketepatan Waktu:</span>
                  <p className="text-stone-600">Manajemen proyek yang disiplin untuk memastikan kunci rumah diserahkan sesuai jadwal.</p>
                </div>
              </li>
            </ul>

          </div>
        </div>
      </div>

      <div id="contact" className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 mx-auto">
        <div className="bg-stone-50 rounded-3xl p-8 md:p-12 border border-stone-100 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            
            <div className="max-w-md">
              <h2 className="text-2xl font-bold text-stone-800">Terhubung Bersama Kami</h2>
              <p className="mt-2 text-stone-600">
                Ikuti perkembangan proyek terbaru kami atau konsultasikan rencana bangunan Anda secara langsung melalui media sosial.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <a 
                style={{ backgroundColor: 'var(--color-cashmere)' }} 
                className="inline-flex items-center gap-x-3 px-6 py-3 rounded-2xl text-stone-900 font-bold shadow-lg shadow-stone-200 hover:brightness-95 transition-all" 
                href="https://wa.me/62xxxxxxxxxxx"
              >
                <svg className="shrink-0 size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l2.27-2.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Chat WhatsApp
              </a>

              <a className="size-12 inline-flex justify-center items-center rounded-2xl bg-white border border-stone-200 text-stone-600 hover:text-stone-800 hover:border-stone-300 transition-all shadow-sm" href="https://instagram.com/razen.construction" aria-label="Instagram">
                <svg className="shrink-0 size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>

              <a className="size-12 inline-flex justify-center items-center rounded-2xl bg-white border border-stone-200 text-stone-600 hover:text-stone-800 hover:border-stone-300 transition-all shadow-sm" href="#" aria-label="Facebook">
                <svg className="shrink-0 size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>

              <a className="size-12 inline-flex justify-center items-center rounded-2xl bg-white border border-stone-200 text-stone-600 hover:text-stone-800 hover:border-stone-300 transition-all shadow-sm" href="#" aria-label="YouTube">
                <svg className="shrink-0 size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17Z"/>
                  <path d="m10 15 5-3-5-3z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}