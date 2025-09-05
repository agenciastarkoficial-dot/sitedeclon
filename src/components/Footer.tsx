
import React from 'react';
import { Instagram, Linkedin, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full py-16 px-6 md:px-12 border-t border-gray-800" style={{ backgroundColor: '#1f1f1f' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="text-2xl font-bold text-white">STARK</div>
            </div>
            <p className="text-gray-300 max-w-md leading-relaxed">
              Tecnologia e Marketing para escalar negócios no Brasil e em Portugal.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="https://www.linkedin.com/company/stark-brazil" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 transition-all duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="https://www.instagram.com/stark.brazil?igsh=eWxhOXA3eHljbGYz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 transition-all duration-300"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://wa.me/message/MQUZHCZQ2TL3H1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 transition-all duration-300"
              >
                <MessageCircle size={20} />
              </a>
            </div>
            
            {/* World Map Section */}
            <div className="mt-8 space-y-4">
              <h4 className="font-semibold text-lg text-white">Nossas bases :)</h4>
              <div className="relative bg-gray-900 p-6 rounded-lg border border-gray-700">
                <svg viewBox="0 0 900 450" className="w-full h-auto">
                  {/* World map background */}
                  <rect width="900" height="450" fill="#2a2a2a"/>
                  
                  {/* North America */}
                  <path d="M50,120 Q80,80 120,90 Q160,85 200,100 Q220,110 210,140 Q200,160 180,170 Q140,180 120,170 Q90,165 70,150 Q45,140 50,120 Z" fill="#4a4a4a"/>
                  
                  {/* United States - highlighted */}
                  <path d="M80,130 Q120,125 160,135 Q180,140 175,155 Q170,165 150,160 Q110,165 90,155 Q75,145 80,130 Z" fill="#10b981"/>
                  
                  {/* South America */}
                  <path d="M200,200 Q220,190 240,210 Q250,240 245,280 Q240,320 230,350 Q220,370 210,350 Q200,320 195,290 Q190,250 200,200 Z" fill="#4a4a4a"/>
                  
                  {/* Brazil - highlighted */}
                  <path d="M210,220 Q230,215 235,240 Q240,270 235,300 Q230,320 225,310 Q220,290 215,260 Q210,240 210,220 Z" fill="#10b981"/>
                  
                  {/* Europe */}
                  <path d="M420,100 Q450,95 480,105 Q500,110 495,130 Q490,145 470,140 Q440,135 420,125 Q415,115 420,100 Z" fill="#4a4a4a"/>
                  
                  {/* Portugal - highlighted */}
                  <path d="M415,115 Q425,110 430,120 Q435,130 430,135 Q425,140 420,135 Q415,125 415,115 Z" fill="#10b981"/>
                  
                  {/* Africa */}
                  <path d="M430,150 Q470,145 500,160 Q520,180 515,220 Q510,260 495,290 Q480,310 460,300 Q440,280 435,240 Q430,200 430,150 Z" fill="#4a4a4a"/>
                  
                  {/* Asia */}
                  <path d="M520,90 Q580,85 640,100 Q680,110 720,130 Q740,150 735,180 Q720,200 680,190 Q640,185 600,175 Q560,165 530,155 Q515,135 520,90 Z" fill="#4a4a4a"/>
                  
                  {/* Australia */}
                  <path d="M650,280 Q690,275 720,285 Q740,295 735,310 Q720,320 690,315 Q660,310 650,300 Q645,290 650,280 Z" fill="#4a4a4a"/>
                  
                  {/* Location markers */}
                  <circle cx="140" cy="145" r="4" fill="#22c55e" className="animate-pulse"/>
                  <circle cx="225" cy="260" r="4" fill="#22c55e" className="animate-pulse"/>
                  <circle cx="422" cy="125" r="4" fill="#22c55e" className="animate-pulse"/>
                </svg>
                
                <div className="mt-4 grid grid-cols-1 gap-2 text-sm">
                  <div className="flex items-center gap-3 text-emerald-400">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="font-medium">Brasil</span>
                  </div>
                  <div className="flex items-center gap-3 text-emerald-400">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="font-medium">Estados Unidos</span>
                  </div>
                  <div className="flex items-center gap-3 text-emerald-400">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="font-medium">Portugal</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-white">Produtos e Serviços</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Criação de Sites</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Desenvolvimento de Software</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Aplicativos</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Equipe de Marketing</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-white">Empresa</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Sobre a Stark</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
              <li>
                <a 
                  href="https://wa.me/message/MQUZHCZQ2TL3H1" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  <MessageCircle size={16} />
                  Contato
                </a>
              </li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-white">Recursos</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Documentação</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Tutoriais</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Suporte</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-center items-center">
          <div className="text-gray-400 text-sm">© 2025 Stark. Todos os direitos reservados.</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
