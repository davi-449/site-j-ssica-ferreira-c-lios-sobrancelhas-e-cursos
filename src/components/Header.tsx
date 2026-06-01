import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-white/80 backdrop-blur-sm py-5'}`}>
      <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
        <a href="#" className="text-2xl font-display font-bold tracking-tight">
          Jéssica Ferreira <span className="text-primary text-3xl leading-none">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
          <a href="#sobre" className="hover:text-primary transition-colors">Sobre</a>
          <a href="#servicos" className="hover:text-primary transition-colors">Serviços</a>
          <a href="#depoimentos" className="hover:text-primary transition-colors">Avaliações</a>
          <a 
            href="https://wa.me/5511995916043" 
            target="_blank" 
            rel="noreferrer"
            className="bg-primary text-white px-6 py-2.5 rounded-full hover:bg-[#b08746] transition-all shadow-lg hover:shadow-xl"
          >
            Agende seu Horário
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-6 px-6 md:hidden flex flex-col gap-4"
          >
            <a href="#sobre" onClick={() => setIsMobileMenuOpen(false)} className="text-lg">Sobre</a>
            <a href="#servicos" onClick={() => setIsMobileMenuOpen(false)} className="text-lg">Serviços</a>
            <a href="#depoimentos" onClick={() => setIsMobileMenuOpen(false)} className="text-lg">Avaliações</a>
            <a 
              href="https://wa.me/5511995916043" 
              target="_blank" 
              rel="noreferrer"
              className="bg-primary text-center text-white px-6 py-3 rounded-full mt-4"
            >
              Agende seu Horário
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;