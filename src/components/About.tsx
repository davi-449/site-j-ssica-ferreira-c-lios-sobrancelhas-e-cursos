import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://loremflickr.com/800/1000/woman,salon,2" 
                alt="Jéssica Ferreira em atendimento" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative background shape */}
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-secondary rounded-full -z-10 blur-3xl opacity-60"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Muito além da <span className="text-primary italic">estética</span>.
            </h2>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                A marca <strong>Jéssica Ferreira</strong> nasceu da paixão por transformar olhares e devolver a autoestima das mulheres. Localizado no bairro Aliança, em Ribeirão Pires, nosso espaço foi pensado para oferecer uma experiência verdadeiramente acolhedora e luxuosa.
              </p>
              <p>
                Não entregamos apenas procedimentos; entregamos um momento de pausa. Com técnicas avançadas e materiais de ponta, garantimos resultados naturais, duradouros e seguros para a saúde dos seus fios.
              </p>
              <p>
                Além dos atendimentos, também formamos novas profissionais no mercado da beleza através de nossos cursos exclusivos, compartilhando anos de expertise.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-gray-100 pt-10">
              <div>
                <p className="text-4xl font-display font-bold text-primary mb-2">5.0</p>
                <p className="text-sm font-medium uppercase tracking-wider text-gray-500">Classificação Máxima</p>
              </div>
              <div>
                <p className="text-4xl font-display font-bold text-primary mb-2">+30</p>
                <p className="text-sm font-medium uppercase tracking-wider text-gray-500">Avaliações Positivas</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;