import Image from 'next/image';
import { Testimonial } from '@/types';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  // Duplikat data untuk efek infinite scroll
  const doubledTestimonials = [...testimonials, ...testimonials];

  return (
    <div id="testimoni" className="py-10 overflow-hidden bg-stone-50">
      <div className="max-w-2xl text-center mx-auto mb-10 lg:mb-14 px-4">
        <h2 className="text-2xl font-bold md:text-4xl text-stone-800">Apa Kata Mereka?</h2>
        <p className="mt-1 text-stone-600">Kepercayaan pelanggan adalah prioritas utama Razen Construction.</p>
      </div>

      <div className="flex flex-col gap-8">
        
        <div className="relative flex overflow-hidden">
          <div className="flex flex-nowrap gap-6 animate-loop-scroll-left w-max">
            {doubledTestimonials.map((testimonial, index) => (
              <div key={`${testimonial.id}-${index}`} className="flex-none w-[350px] bg-white border border-stone-200 p-6 rounded-2xl shadow-sm">
                <div className="flex items-center gap-x-4 mb-4">
                  <Image 
                    className="size-10 rounded-full object-cover" 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    width={40}
                    height={40}
                  />
                  <div className="grow">
                    <p className="font-bold text-stone-800">{testimonial.name}</p>
                  </div>
                </div>
                <p className="text-stone-600 text-sm italic leading-relaxed">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes loop-scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .animate-loop-scroll-left {
          animation: loop-scroll-left 50s linear infinite;
        }
      `}</style>
    </div>
  );
}