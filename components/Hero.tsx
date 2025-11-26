import React from 'react';
import { Section } from '../types';

interface HeroProps {
  onPetitionClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onPetitionClick }) => {
  return (
    <div className="relative bg-stone-900 min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Placeholder using Picsum with a grayscale filter for mood */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Kailasa Temple Background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/50 to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h2 className="text-saffron-500 text-lg md:text-xl font-bold tracking-[0.3em] uppercase mb-4 animate-fade-in-up">
          Rashtrakuta Era • 8th Century AD
        </h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-stone-100 mb-6 leading-tight drop-shadow-2xl">
          The Monolith<br />of Kailasa
        </h1>
        <p className="text-stone-300 text-lg md:text-2xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Carved top-down from a single volcanic rock. An architectural impossibility. A divine masterpiece.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onPetitionClick}
            className="px-8 py-4 bg-saffron-600 hover:bg-saffron-500 text-white text-lg font-bold rounded-full transition-all transform hover:scale-105 shadow-lg shadow-saffron-900/50"
          >
            Sign the Petition
          </button>
          <a 
            href="#history"
            className="px-8 py-4 bg-transparent border-2 border-stone-500 text-stone-300 hover:border-stone-100 hover:text-white rounded-full transition-all text-lg font-medium"
          >
            Explore History
          </a>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-0 right-0 text-center animate-bounce text-stone-500">
        <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;