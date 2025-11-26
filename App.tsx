import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import History from './components/History';
import Petition from './components/Petition';
import ChatGuide from './components/ChatGuide';
import { Section } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.HOME);

  const handlePetitionClick = () => {
    setActiveSection(Section.PETITION);
    const element = document.getElementById('petition');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavClick = (section: Section) => {
    setActiveSection(section);
    let elementId = '';
    switch (section) {
        case Section.HOME: elementId = 'home'; break; // Hero is top
        case Section.HISTORY: elementId = 'history'; break;
        case Section.PETITION: elementId = 'petition'; break;
        case Section.GUIDE: elementId = 'guide'; break;
    }
    
    if (section === Section.HOME) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        const element = document.getElementById(elementId);
        element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-saffron-200 selection:text-saffron-900">
      <Navbar activeSection={activeSection} setActiveSection={handleNavClick} />
      
      <main>
        <div id="home">
            <Hero onPetitionClick={handlePetitionClick} />
        </div>
        
        <History />
        
        <Petition />
        
        <ChatGuide />
      </main>

      <footer className="bg-stone-950 text-stone-500 py-8 text-center border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4">
            <p className="mb-2">© {new Date().getFullYear()} Kailasa Heritage Project.</p>
            <p className="text-sm opacity-60">This is a tribute website. Not officially affiliated with ASI.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;