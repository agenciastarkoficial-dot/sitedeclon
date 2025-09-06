
import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Conseguimos lançar nosso novo site em menos de 7 dias com a Stark. O processo foi rápido, simples e trouxe muito mais credibilidade para nossa empresa.",
      author: "Mariana Lopes",
      position: "Diretora da Farmácia Brasil",
      avatar: "bg-cosmic-light/30",
      flag: "/lovable-uploads/c26af765-e896-4c97-9c4f-b47acbb2cfb4.png"
    },
    {
      quote: "A Stark desenvolveu um sistema sob medida para nossa clínica. Hoje conseguimos gerenciar pacientes e relatórios em tempo real, o que otimizou todo nosso atendimento.",
      author: "Dr. Ricardo Mendes",
      position: "Clínica Sorriso+",
      avatar: "bg-cosmic-light/20",
      flag: "/lovable-uploads/c26af765-e896-4c97-9c4f-b47acbb2cfb4.png"
    },
    {
      quote: "Com a equipe de marketing da Stark, nossas vendas cresceram mais de 40% em apenas 3 meses. A gestão de anúncios e o suporte diário fazem toda a diferença.",
      author: "Joana Silva",
      position: "CEO da FitBox Portugal",
      avatar: "bg-cosmic-light/40",
      flag: "/lovable-uploads/a88c8067-c324-4750-8f08-57b14c7f301c.png"
    }
  ];
  
  return (
    <section className="w-full py-20 px-6 md:px-12 bg-card relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 cosmic-grid opacity-20"></div>
      
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter text-foreground">
            Confiança que nossos clientes depositam na Stark
          </h2>
          <p className="text-muted-foreground text-lg">
            Veja como transformamos negócios com nossos sites, softwares e marketing
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="p-6 rounded-xl border border-border bg-background/80 backdrop-blur-sm hover:border-border/60 transition-all duration-300"
            >
              <div className="mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-primary inline-block mr-1">★</span>
                ))}
              </div>
              <p className="text-lg mb-8 text-foreground/90 italic">"{testimonial.quote}"</p>
              <div className="flex items-center gap-4">
                <div className={`h-12 w-12 rounded-full ${testimonial.avatar} bg-muted flex items-center justify-center overflow-hidden`}>
                  <img 
                    src={testimonial.flag} 
                    alt="Flag" 
                    className="w-8 h-6 object-cover rounded"
                  />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{testimonial.author}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
