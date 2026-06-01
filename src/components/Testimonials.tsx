import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonialsList = [
  {
    name: "Ana Cláudia",
    text: "Simplesmente o melhor atendimento de Ribeirão Pires. Meus cílios duram muito e o volume brasileiro ficou super natural. Amo e recomendo!",
  },
  {
    name: "Beatriz S.",
    text: "Fiz o curso VIP de cílios e foi um divisor de águas na minha carreira. A Jéssica ensina com muita paciência e não esconde nada.",
  },
  {
    name: "Carla Mendes",
    text: "Ambiente impecável. Fiz minha sobrancelha e me senti uma rainha. Profissionalismo puro, nota 1000!",
  }
];

const Testimonials = () => {
  return (
    <section id="depoimentos" className="py-24 bg-secondary">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">A Voz de quem <span className="text-primary italic">Aprovou</span></h2>
          <p className="text-gray-700">Temos orgulho da nossa classificação 5 estrelas baseada em dezenas de avaliações reais.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonialsList.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-white"
            >
              <div className="flex gap-1 text-primary mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic text-lg leading-relaxed">"{item.text}"</p>
              <p className="font-bold text-foreground">- {item.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;