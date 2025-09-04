import React from 'react';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

const ClientLogos = () => {
  // Client logos with SVG paths for white/monochromatic versions
  const clientLogos = [
    { 
      name: "DP Fisco", 
      logo: (
        <svg width="120" height="60" viewBox="0 0 120 60" fill="none" className="w-full h-full">
          <text x="10" y="40" fill="white" fontSize="24" fontWeight="bold" fontFamily="Arial, sans-serif">DP</text>
          <text x="10" y="55" fill="white/70" fontSize="12" fontFamily="Arial, sans-serif">FISCO</text>
        </svg>
      )
    },
    { 
      name: "Reação Digital", 
      logo: (
        <svg width="140" height="60" viewBox="0 0 140 60" fill="none" className="w-full h-full">
          <rect x="10" y="15" width="25" height="25" rx="3" fill="white"/>
          <text x="45" y="28" fill="white" fontSize="14" fontWeight="600" fontFamily="Arial, sans-serif">REAÇÃO</text>
          <text x="45" y="42" fill="white/70" fontSize="12" fontFamily="Arial, sans-serif">DIGITAL</text>
        </svg>
      )
    },
    { 
      name: "Farmácia Artesanal", 
      logo: (
        <svg width="160" height="60" viewBox="0 0 160 60" fill="none" className="w-full h-full">
          <circle cx="25" cy="30" r="12" stroke="white" strokeWidth="2" fill="none"/>
          <path d="M20 30h10M25 25v10" stroke="white" strokeWidth="2"/>
          <text x="45" y="28" fill="white" fontSize="12" fontWeight="600" fontFamily="Arial, sans-serif">FARMÁCIA</text>
          <text x="45" y="42" fill="white/70" fontSize="10" fontFamily="Arial, sans-serif">ARTESANAL</text>
        </svg>
      )
    },
    { 
      name: "Cagiotech", 
      logo: (
        <svg width="120" height="60" viewBox="0 0 120 60" fill="none" className="w-full h-full">
          <circle cx="20" cy="20" r="3" fill="white"/>
          <circle cx="30" cy="20" r="3" fill="white"/>
          <circle cx="25" cy="30" r="3" fill="white"/>
          <path d="M20 20L30 20L25 30Z" stroke="white" strokeWidth="1" fill="none"/>
          <text x="10" y="50" fill="white" fontSize="14" fontWeight="600" fontFamily="Arial, sans-serif">CAGIOTECH</text>
        </svg>
      )
    },
    { 
      name: "Roup", 
      logo: (
        <svg width="100" height="60" viewBox="0 0 100 60" fill="none" className="w-full h-full">
          <rect x="15" y="20" width="20" height="20" rx="4" fill="white"/>
          <text x="10" y="50" fill="white" fontSize="18" fontWeight="bold" fontFamily="Arial, sans-serif">ROUP</text>
        </svg>
      )
    },
    { 
      name: "TechSolutions", 
      logo: (
        <svg width="140" height="60" viewBox="0 0 140 60" fill="none" className="w-full h-full">
          <rect x="10" y="20" width="6" height="20" fill="white"/>
          <rect x="20" y="15" width="6" height="25" fill="white"/>
          <rect x="30" y="18" width="6" height="22" fill="white"/>
          <text x="45" y="35" fill="white" fontSize="14" fontWeight="600" fontFamily="Arial, sans-serif">TECHSOLUTIONS</text>
        </svg>
      )
    },
    { 
      name: "InnovaCorp", 
      logo: (
        <svg width="130" height="60" viewBox="0 0 130 60" fill="none" className="w-full h-full">
          <polygon points="20,15 30,25 20,35 10,25" fill="white"/>
          <text x="40" y="32" fill="white" fontSize="14" fontWeight="600" fontFamily="Arial, sans-serif">INNOVACORP</text>
        </svg>
      )
    },
    { 
      name: "DigitalFlow", 
      logo: (
        <svg width="130" height="60" viewBox="0 0 130 60" fill="none" className="w-full h-full">
          <path d="M10 25 Q25 15 40 25 Q55 35 70 25" stroke="white" strokeWidth="3" fill="none"/>
          <text x="10" y="45" fill="white" fontSize="12" fontWeight="600" fontFamily="Arial, sans-serif">DIGITALFLOW</text>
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