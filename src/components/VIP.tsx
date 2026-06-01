import React from 'react';
import { motion } from 'framer-motion';

const VIP = () => {
  return (
    <section className="py-32 relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://loremflickr.com/1920/1080/spa,luxury,6" 
          alt="Experiência VIP" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/80"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto glass-card p-12 md:p-20 rounded-3xl border-white/10 shadow-2xl"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8 leading-tight">
            A Experiência Exclusiva <br /> <span className="text-primary italic">Jéssica Ferreira</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-10 max-w-2xl mx-auto">
            No coração de Ribeirão Pires, criamos um santuário focado inteiramente em você. Não somos apenas um estúdio, somos o destino definitivo para mulheres que exigem a excelência absoluta. Com atendimento VIP e protocolos premium, elevamos o seu padrão de beleza a um novo nível.
          </p>
          <a 
            href="https://wa.me/5511995916043" 
            target="_blank" 
            rel="noreferrer"
            className="inline-block bg-primary text-white px-10 py-5 rounded-full font-medium text-lg hover:bg-white hover:text-foreground transition-all duration-300 shadow-xl"
          >
            Seja uma Cliente VIP
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default VIP;