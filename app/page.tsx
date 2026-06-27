import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import IconSection from '@/components/IconSection';
import Timeline from '@/components/Timeline';
import PortfolioGrid from '@/components/PortfolioGrid';
import Testimonials from '@/components/Testimonials';
import { services, portfolios, testimonials } from '@/lib/data';

export default function Home() {
  return (
    <>
      <div data-aos="fade-up" data-aos-duration="1000">
        <Hero />
      </div>

      <div className="overflow-hidden" data-aos="fade-right" data-aos-delay="100">
        <Services services={services} />
      </div>

      <div className="overflow-hidden" data-aos="fade-left" data-aos-delay="100">
        <About />
      </div>
      
      <div data-aos="zoom-in" data-aos-delay="200">
        <IconSection />   
      </div>
      
      <div data-aos="fade-up">
        <Timeline />
      </div>
      
      <div data-aos="zoom-in-up" data-aos-delay="100">
        <PortfolioGrid portfolios={portfolios} />
      </div>
      
      <div data-aos="fade-up">
        <Testimonials testimonials={testimonials} />
      </div>
    </>
  );
}