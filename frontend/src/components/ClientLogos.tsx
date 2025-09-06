import React from 'react';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

const ClientLogos = () => {
  // Client logos using the provided company logos
  const clientLogos = [
    { 
      name: "CAGIOTECH", 
      logo: (
        <img 
          src="https://customer-assets.emergentagent.com/job_ccd25c97-f564-478c-ab36-03b137199a9a/artifacts/6v73i8i2_CAGIO%20%283%29.png" 
          alt="CAGIOTECH" 
          className="h-12 w-auto object-contain filter brightness-0 invert"
        />
      )
    },
    { 
      name: "DP FISCO", 
      logo: (
        <img 
          src="https://customer-assets.emergentagent.com/job_ccd25c97-f564-478c-ab36-03b137199a9a/artifacts/6z6f57gd_DP%20FISCO%20%281%29.png" 
          alt="DP FISCO" 
          className="h-12 w-auto object-contain filter brightness-0 invert"
        />
      )
    },
    { 
      name: "ROUP", 
      logo: (
        <img 
          src="https://customer-assets.emergentagent.com/job_ccd25c97-f564-478c-ab36-03b137199a9a/artifacts/1icv9rrg_ROUP%20%281%29.png" 
          alt="ROUP" 
          className="h-12 w-auto object-contain filter brightness-0 invert"
        />
      )
    },
    { 
      name: "FARMÁCIA ARTESANAL", 
      logo: (
        <img 
          src="https://customer-assets.emergentagent.com/job_ccd25c97-f564-478c-ab36-03b137199a9a/artifacts/wdeqa8rq_FARMACIA%20%281%29.png" 
          alt="FARMÁCIA ARTESANAL" 
          className="h-12 w-auto object-contain filter brightness-0 invert"
        />
      )
    },
    { 
      name: "BASE", 
      logo: (
        <img 
          src="https://customer-assets.emergentagent.com/job_ccd25c97-f564-478c-ab36-03b137199a9a/artifacts/eu5996d6_BASE%20%20%281%29.png" 
          alt="BASE" 
          className="h-12 w-auto object-contain filter brightness-0 invert"
        />
      )
    }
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
                <CarouselItem key={`${client.name}-${index}`} className="pl-4 md:basis-1/3 lg:basis-1/5">
                  <div className="flex items-center justify-center h-24 px-6">
                    <div className="w-32 h-16 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity duration-300 cursor-pointer">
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
                    <div className="w-32 h-16 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity duration-300 cursor-pointer">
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