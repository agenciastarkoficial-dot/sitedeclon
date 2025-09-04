import React from 'react';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

const ClientLogos = () => {
  // Mock client logos - in a real scenario, these would be actual client logos
  const clientLogos = [
    { name: "DPFISCO", logo: "DPFISCO" },
    { name: "TechCorp", logo: "TECHCORP" },
    { name: "Reação Digital", logo: "REAÇÃO DIGITAL" },
    { name: "InnovaTech", logo: "INNOVATECH" },
    { name: "FarmaBrasil", logo: "FARMABRASIL" },
    { name: "ClinicPlus", logo: "CLINIC+" },
    { name: "MarketPro", logo: "MARKETPRO" },
    { name: "DigitalFlow", logo: "DIGITALFLOW" },
    { name: "BusinessMax", logo: "BUSINESSMAX" },
    { name: "WebSolutions", logo: "WEBSOLUTIONS" },
    { name: "StartupHub", logo: "STARTUPHUB" },
    { name: "GrowthLab", logo: "GROWTHLAB" }
  ];

  const autoplay = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false, stopOnMouseEnter: false })
  );

  return (
    <section className="w-full py-20 px-6 md:px-12 relative overflow-hidden" style={{ backgroundColor: '#141414' }}>
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Title and Subtitle */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter text-white">
            Empresas que confiam na Stark
          </h2>
          <p className="text-gray-300 text-lg">
            Parcerias que fortalecem resultados no Brasil e em Portugal
          </p>
        </div>

        {/* Infinite Carousel */}
        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[autoplay.current]}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {/* Duplicate the logos array to ensure smooth infinite scroll */}
              {[...clientLogos, ...clientLogos].map((client, index) => (
                <CarouselItem key={`${client.name}-${index}`} className="pl-4 md:basis-1/4 lg:basis-1/6">
                  <div className="flex items-center justify-center h-24 px-6">
                    <div className="text-white/80 font-medium text-lg tracking-wider hover:text-white transition-colors duration-300 text-center">
                      {client.logo}
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* Gradient overlays for smooth fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#141414] to-transparent pointer-events-none z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#141414] to-transparent pointer-events-none z-10"></div>
      </div>
    </section>
  );
};

export default ClientLogos;