import React from 'react';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

const ClientLogos = () => {
  // Client logos using actual image files and SVG recreations
  const clientLogos = [
    { 
      name: "DP Fisco", 
      logo: (
        <img 
          src="/lovable-uploads/a88c8067-c324-4750-8f08-57b14c7f301c.png" 
          alt="DP Fisco" 
          className="max-h-12 max-w-24 object-contain filter brightness-0 invert"
        />
      )
    },
    { 
      name: "Reação Digital", 
      logo: (
        <img 
          src="/lovable-uploads/c26af765-e896-4c97-9c4f-b47acbb2cfb4.png" 
          alt="Reação Digital" 
          className="max-h-12 max-w-28 object-contain filter brightness-0 invert"
        />
      )
    },
    { 
      name: "Farmácia Artesanal", 
      logo: (
        <img 
          src="/lovable-uploads/f7319f01-8b2b-4166-943b-f2216ec73620.png" 
          alt="Farmácia Artesanal" 
          className="max-h-12 max-w-32 object-contain filter brightness-0 invert"
        />
      )
    },
    { 
      name: "Cagiotech", 
      logo: (
        <svg width="80" height="48" viewBox="0 0 80 48" fill="none" className="w-full h-full">
          <circle cx="25" cy="24" r="3" fill="white"/>
          <circle cx="35" cy="18" r="2" fill="white"/>
          <circle cx="45" cy="24" r="3" fill="white"/>
          <circle cx="40" cy="30" r="2" fill="white"/>
          <path d="M25 24L35 18L45 24L40 30L25 24Z" stroke="white" strokeWidth="1" fill="none"/>
        </svg>
      )
    },
    { 
      name: "Roup", 
      logo: (
        <svg width="100" height="48" viewBox="0 0 100 48" fill="none" className="w-full h-full">
          <text x="20" y="32" fill="white" fontSize="20" fontWeight="bold" fontFamily="Arial, sans-serif">ROUP</text>
        </svg>
      )
    },
    { 
      name: "TechSolutions", 
      logo: (
        <svg width="140" height="48" viewBox="0 0 140 48" fill="none" className="w-full h-full">
          <rect x="10" y="16" width="4" height="16" fill="white"/>
          <rect x="18" y="12" width="4" height="20" fill="white"/>
          <rect x="26" y="14" width="4" height="18" fill="white"/>
          <text x="40" y="28" fill="white" fontSize="12" fontWeight="600" fontFamily="Arial, sans-serif">TECHSOLUTIONS</text>
        </svg>
      )
    },
    { 
      name: "InnovaCorp", 
      logo: (
        <svg width="130" height="48" viewBox="0 0 130 48" fill="none" className="w-full h-full">
          <polygon points="20,12 28,20 20,28 12,20" fill="white"/>
          <text x="38" y="26" fill="white" fontSize="12" fontWeight="600" fontFamily="Arial, sans-serif">INNOVACORP</text>
        </svg>
      )
    },
    { 
      name: "DigitalFlow", 
      logo: (
        <svg width="130" height="48" viewBox="0 0 130 48" fill="none" className="w-full h-full">
          <path d="M10 20 Q25 12 40 20 Q55 28 70 20" stroke="white" strokeWidth="2" fill="none"/>
          <text x="10" y="36" fill="white" fontSize="10" fontWeight="600" fontFamily="Arial, sans-serif">DIGITALFLOW</text>
        </svg>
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