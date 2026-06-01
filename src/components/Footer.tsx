import React from 'react';
import { Phone, MapPin, Instagram } from 'lucide-react';
import Map from './Map';

const Footer = () => {
  return (
    <footer className="bg-foreground text-white pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          
          <div>
            <h3 className="text-3xl font-display font-bold mb-8">
              Jéssica Ferreira <span className="text-primary">.</span>
            </h3>
            <p className="text-gray-400 mb-10 max-w-md">
              A sua referência em beleza e formação profissional em Ribeirão Pires. Elevamos o padrão da estética com técnicas exclusivas e atendimento premium.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                  <MapPin size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-medium">Endereço</p>
                  <p className="text-sm text-gray-400">R. Frederico Maziero, 174 - Aliança, Ribeirão Pires - SP, 09403-500</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                  <Phone size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-medium">Contato / WhatsApp</p>
                  <a href="https://wa.me/5511995916043" target="_blank" rel="noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors">11 99591-6043</a>
                </div>
              </div>

              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                  <Instagram size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-medium">Instagram</p>
                  <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">@jessicaferreira.beauty</a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Como Chegar</h4>
            <Map />
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Jéssica Ferreira Cílios e Sobrancelhas. Todos os direitos reservados.</p>
          <p>Design Exclusivo - Premium Experience.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;