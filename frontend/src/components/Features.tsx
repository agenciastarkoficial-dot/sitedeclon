
import React from 'react';
import { Globe, Code, Smartphone, Megaphone, MapPin, BarChart3 } from "lucide-react";

const Features = () => {
  const services = [
    {
      title: "Sites Profissionais",
      description: "Desenvolvemos sites modernos, rápidos e responsivos. Entrega em até 7 dias com domínio e hospedagem inclusos.",
      icon: <Globe size={32} className="icon-gradient" />
    },
    {
      title: "Softwares Sob Medida",
      description: "Soluções personalizadas para gestão de clientes, vendas, relatórios e automação de processos.",
      icon: <Code size={32} className="icon-gradient" />
    },
    {
      title: "Aplicativos Mobile",
      description: "Criação de apps para Android e iOS, conectando empresas e clientes com tecnologia de ponta.",
      icon: <Smartphone size={32} className="icon-gradient" />
    },
    {
      title: "Marketing Completo",
      description: "Equipe exclusiva com gestão de redes sociais, anúncios, criativos e branding estratégico.",
      icon: <Megaphone size={32} className="icon-gradient" />
    },
    {
      title: "Google Meu Negócio",
      description: "Otimização e gestão para sua empresa ser encontrada facilmente no Google Maps e gerar mais clientes.",
      icon: <MapPin size={32} className="icon-gradient" />
    },
    {
      title: "CRM & Performance",
      description: "Organize leads, acompanhe resultados e tenha relatórios inteligentes para crescer com dados reais.",
      icon: <BarChart3 size={32} className="icon-gradient" />
    }
  ];
  
  return (
    <section id="features" className="w-full py-16 md:py-20 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tighter text-white">
            Tudo o que o seu negócio precisa para crescer
          </h2>
          <p className="text-gray-400 text-lg md:text-xl">
            Sites, softwares, apps e marketing com performance no Brasil e em Portugal.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="features-gradient border border-gray-800 rounded-lg p-8 hover:border-gray-700 transition-all duration-300 group"
            >
              <div className="flex flex-col space-y-4">
                <div className="flex items-center justify-start">
                  <div className="p-3 rounded-lg bg-gray-900/50 group-hover:bg-gray-900 transition-colors duration-300">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-white tracking-tight">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
