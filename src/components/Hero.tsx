import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://loremflickr.com/1920/1080/eyelashes,beauty,1" 
          alt="Extensão de cílios" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 grid lg:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center max-w-2xl py-20"
        >
          <div className="inline-flex items-center gap-2 text-primary font-medium mb-6 uppercase tracking-wider text-sm">
            <MapPin size={16} />
            <span>Aliança, Ribeirão Pires - SP</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6">
            O Padrão de Ouro em <span className="text-primary italic font-light">Cílios & Sobrancelhas</span>
          </h1>
          
          <p className="text-lg lg:text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
            Descubra o refúgio da sua beleza. Especialistas em extensão de cílios, design de sobrancelhas e cursos de formação de alto nível.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://wa.me/5511995916043" 
              target="_blank" 
              rel="noreferrer"
              className="bg-foreground text-white px-8 py-4 rounded-full text-center hover:bg-black transition-colors font-medium text-lg flex items-center justify-center gap-2"
            >
              Agendar Avaliação
            </a>
            <a 
              href="#servicos" 
              className="bg-transparent border border-gray-300 bg-white/50 backdrop-blur-sm text-foreground px-8 py-4 rounded-full text-center hover:border-foreground transition-colors font-medium text-lg"
            >
              Conhecer Serviços
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;