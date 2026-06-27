import Image from 'next/image';
import Link from 'next/link';
import { Service } from '@/types';

interface ServicesProps {
  services: Service[];
}

export default function Services({ services }: ServicesProps) {
  return (
    <div id="layanan" className="max-w-[85rem] px-4 py-12 lg:px-8 lg:py-16 mx-auto">
      <div className="max-w-2xl mb-10 lg:mb-14">
        <h2 className="text-3xl font-bold text-stone-800 md:text-4xl md:leading-tight">Layanan Kami</h2>
        <p className="mt-1 text-stone-600">Solusi menyeluruh untuk kebutuhan properti Anda di Yogyakarta.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12">
        {services.map((service) => (
          <Link key={service.slug} className="group flex flex-col h-full focus:outline-none" href={`/services/${service.slug}`}>
            <div className="aspect-video overflow-hidden bg-stone-100 rounded-2xl">
              <Image 
                className="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out object-cover w-full h-full rounded-2xl"
                src={service.image} 
                alt={service.title}
                width={600}
                height={400}
              />
            </div>

            <div className="pt-4 flex flex-col flex-grow">
              <h3 className="relative inline-block self-start font-bold text-xl text-stone-800 before:absolute before:bottom-0.5 before:start-0 before:-z-1 before:w-full before:h-1 before:bg-stone-300 before:transition before:origin-left before:scale-x-0 group-hover:before:scale-x-100">
                {service.title}
              </h3>
              <p className="mt-2 text-stone-600 flex-grow text-sm leading-relaxed">
                {service.short_description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {service.features.slice(0, 2).map((feature, index) => (
                  <span key={index} className="py-1 px-3 bg-white border border-stone-200 text-stone-600 text-xs rounded-full font-medium">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}