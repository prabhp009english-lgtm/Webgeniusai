import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import GeneratorModal from './components/GeneratorModal';

const App: React.FC = () => {
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);

  // Helper function to open chat with specific context
  const openChat = (attributes?: Record<string, string>) => {
    const tawk = (window as any).Tawk_API;
    
    if (tawk && typeof tawk.maximize === 'function') {
      // Pass information to the admin dashboard if attributes are provided
      if (attributes && typeof tawk.setAttributes === 'function') {
        tawk.setAttributes(attributes, function(error: any){});
      }

      // Open the chat widget immediately
      tawk.maximize();
    } else {
      // Fallback: If chat is blocked (e.g. adblocker) or not loaded, scroll to Contact section
      console.warn("Chat widget not loaded, redirecting to contact form.");
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPlan = (name: string, price: string) => {
    openChat({
      'interested_plan': name,
      'plan_price': price,
      'status': 'checkout_initiated'
    });
    console.log(`User initiated order for ${name} (${price})`);
  };

  const handleGetStarted = () => {
    // Open chat directly when clicking Get Started
    openChat({
      'source': 'hero_get_started',
      'status': 'interested_lead'
    });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <section id="home">
          <Hero onGetStarted={handleGetStarted} />
        </section>
        <section id="how-it-works">
          <HowItWorks />
        </section>
        <section id="features">
          <Features />
        </section>
        <section id="pricing">
          <Pricing onSelectPlan={handleSelectPlan} />
        </section>
        <section id="testimonials">
          <Testimonials />
        </section>
        <section id="about">
          <AboutUs />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
      
      {/* 
        GeneratorModal is kept in the codebase but currently inactive 
        as "Get Started" now directs to Chat.
      */}
      <GeneratorModal 
        isOpen={isGeneratorOpen} 
        onClose={() => setIsGeneratorOpen(false)} 
      />
    </div>
  );
};

export default App;