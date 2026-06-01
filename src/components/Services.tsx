import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const servicesList = [
  {
    title: "Extensão de Cílios",
    description: "Técnicas variadas (Clássico, Volume Brasileiro, Volume Russo) para um olhar marcante e sob medida para o seu rosto.",
    image: "https://loremflickr.com/800/1000/lashes,eyes,3",
  },
  {
    title: "Design de Sobrancelhas",
    description: "Mapeamento facial completo, henna e brow lamination para fios perfeitamente alinhados e preenchidos.",
    image: "https://loremflickr.com/800/1000/brows,makeup,4",
  },
  {
    title: "Cursos de Elite",
    description: "Formação completa para iniciantes e especialização para profissionais que desejam se destacar no mercado da beleza.",
    image: "https://loremflickr.com/800/1000/learning,beauty,5",
  }
];

const Services = () => {
  return (
    <section id="servicos" className="py-24 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Nosso <span className="text-primary italic">Portfólio</span></h2>
          <p className="text-gray-600 text-lg">Especialidades desenvolvidas para realçar os traços únicos da sua beleza com segurança e sofisticação.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <a 
                href="https://wa.me/5511995916043" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center text-primary font-medium group-hover:text-[#b08746] transition-colors"
              >
                Saber mais <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;