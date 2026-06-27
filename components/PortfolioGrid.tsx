import Image from 'next/image';
import Link from 'next/link';
import { Portfolio } from '@/types';

interface PortfolioGridProps {
  portfolios: Portfolio[];
}

export default function PortfolioGrid({ portfolios }: PortfolioGridProps) {
  return (
    <div id="proyek" className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      <div className="max-w-2xl text-center mx-auto mb-10 lg:mb-14">
        <h2 className="text-2xl font-bold md:text-4xl md:leading-tight text-stone-800">Garapan Terbaru Kami</h2>
        <p className="mt-1 text-stone-600">Dedikasi Razen Construction dalam menghadirkan hunian kokoh dan estetis di Yogyakarta.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 lg:mb-14">
        {portfolios.map((project) => (
          <Link 
            key={project.slug} 
            className="group flex flex-col h-full bg-white border border-stone-200 shadow-sm rounded-xl hover:shadow-md focus:outline-none transition" 
            href={`/portfolio/${project.slug}`}
          >
            <div className="aspect-video overflow-hidden rounded-t-xl">
              <Image 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out" 
                src={project.image} 
                alt={project.title}
                width={400}
                height={300}
              />
            </div>

            <div className="p-4 md:p-5 flex flex-col flex-grow">
              <p className="text-xs uppercase font-bold text-stone-400">
                {project.category}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-stone-800 group-hover:text-stone-600">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-stone-500 line-clamp-2">
                {project.description}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center">
        <div className="inline-block bg-white border border-stone-200 shadow-sm rounded-full">
          <div className="py-3 px-4 flex items-center gap-x-2">
            <p className="text-stone-600">
              Ingin melihat lebih banyak karya kami?
            </p>
            <Link className="inline-flex items-center gap-x-1.5 text-stone-800 decoration-2 hover:underline focus:outline-none font-bold" href="/portfolio">
              Lihat Portofolio Lengkap
              <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}