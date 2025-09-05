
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
              <div className="relative">
                <svg viewBox="0 0 800 400" className="w-full max-w-md h-auto">
                  {/* World map simplified paths */}
                  {/* North America */}
                  <path d="M120 80 L200 70 L220 90 L200 120 L150 140 L120 120 Z" fill="#4a4a4a" />
                  {/* USA highlight */}
                  <path d="M120 100 L180 95 L200 110 L180 125 L140 130 L120 115 Z" className="fill-emerald-500" />
                  
                  {/* South America */}
                  <path d="M180 180 L220 170 L240 220 L220 280 L200 300 L180 280 L170 220 Z" fill="#4a4a4a" />
                  {/* Brazil highlight */}
                  <path d="M185 200 L215 195 L225 240 L210 270 L190 265 L185 230 Z" className="fill-emerald-500" />
                  
                  {/* Europe */}
                  <path d="M380 60 L420 55 L440 70 L430 90 L400 95 L380 85 Z" fill="#4a4a4a" />
                  {/* Portugal highlight */}
                  <path d="M375 75 L385 72 L390 85 L385 90 L375 87 Z" className="fill-emerald-500" />
                  
                  {/* Africa */}
                  <path d="M380 120 L450 110 L470 180 L450 250 L400 240 L380 200 Z" fill="#4a4a4a" />
                  
                  {/* Asia */}
                  <path d="M480 60 L600 50 L650 100 L640 160 L580 170 L480 140 Z" fill="#4a4a4a" />
                  
                  {/* Australia */}
                  <path d="M580 220 L640 215 L650 240 L630 250 L580 245 Z" fill="#4a4a4a" />
                </svg>
                <div className="mt-3 flex flex-wrap gap-2 text-sm">
                  <span className="flex items-center gap-2 text-emerald-400">
                    <div className="w-3 h-3 bg-emerald-500 rounded-sm"></div>
                    Brasil
                  </span>
                  <span className="flex items-center gap-2 text-emerald-400">
                    <div className="w-3 h-3 bg-emerald-500 rounded-sm"></div>
                    Estados Unidos
                  </span>
                  <span className="flex items-center gap-2 text-emerald-400">
                    <div className="w-3 h-3 bg-emerald-500 rounded-sm"></div>
                    Portugal
                  </span>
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
