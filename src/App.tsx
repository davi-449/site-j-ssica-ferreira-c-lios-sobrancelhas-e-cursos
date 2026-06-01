import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import VIP from './components/VIP';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <VIP />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;