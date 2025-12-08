import React from 'react';
import { ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background with Slow Zoom Effect */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/paris_roof/1920/1080" 
          alt="Paris Rooftops" 
          className="w-full h-full object-cover animate-[ping_30s_ease-out_infinite] scale-110 grayscale brightness-50"
          style={{ animation: 'kenburns 30s ease-out infinite alternate' }} 
        />
        <style>{`
          @keyframes kenburns {
            from { transform: scale(1); }
            to { transform: scale(1.1); }
          }
        `}</style>
      </div>

      <div className="absolute inset-0 bg-black/30 z-10" />

      {/* Content */}
      <div className="relative z-20 text-center text-white px-4 max-w-4xl">
        <div className="mb-6 opacity-0 animate-fade-in delay-300">
           <span className="text-xs uppercase tracking-[0.4em] border-b border-gold pb-2">Depuis 2025</span>
        </div>
        
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-8 opacity-0 animate-slide-up" style={{ animationDelay: '0.5s' }}>
          Architecture <br /> Tailored to <span className="italic text-gold">Perfection</span>.
        </h1>

        <p className="font-sans text-sm md:text-base tracking-widest uppercase mb-12 opacity-0 animate-slide-up" style={{ animationDelay: '1s' }}>
          Haute-couture residences inspired by Parisian artistry.
        </p>

        <a 
          href="#maison"
          className="inline-block px-12 py-4 border border-white hover:bg-white hover:text-noir transition-all duration-500 text-xs tracking-couture uppercase opacity-0 animate-fade-in"
          style={{ animationDelay: '1.5s' }}
        >
          Explore the Maison
        </a>
      </div>

      {/* Stitch Line Scroll Indicator */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center opacity-0 animate-fade-in" style={{ animationDelay: '2s' }}>
        <div className="h-16 w-px bg-gradient-to-b from-transparent via-gold to-transparent mb-4"></div>
        <span className="text-[10px] uppercase tracking-widest text-gold mb-4">Scroll</span>
      </div>
    </section>
  );
};