
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import KeyFeaturesSection from './components/KeyFeaturesSection';
import InteractiveGenerator from './components/InteractiveGenerator';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <KeyFeaturesSection />
        <InteractiveGenerator />
      </main>
      <Footer />
    </div>
  );
};

export default App;
