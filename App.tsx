import React from 'react';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <main className="min-h-screen bg-black">
      <Hero />
      <MenuSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

export default App;