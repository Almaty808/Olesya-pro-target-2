
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problems from './components/Problems';
import Solution from './components/Solution';
import Features from './components/Features';
import Savings from './components/Savings';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-text-dark selection:bg-primary selection:text-white relative">
      <Navbar />
      <main className="max-w-xl mx-auto px-0 sm:px-4">
        <Hero />
        <Problems />
        <Solution />
        <Features />
        <Savings />
        <Pricing />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
