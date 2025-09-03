
import React from 'react';
import { Instagram, Linkedin, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full py-16 px-6 md:px-12 border-t border-gray-800" style={{ backgroundColor: '#141414' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <div className="md:col-span-2 space-y-6">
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
