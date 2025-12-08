import React from 'react';

export const MaisonInfo: React.FC = () => {
  return (
    <section id="maison" className="py-24 md:py-32 bg-creme relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          
          {/* Left: Image */}
          <div className="w-full md:w-1/2 relative group">
             <div className="absolute top-4 -left-4 w-full h-full border border-gold/50 z-0 transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2"></div>
             <img 
               src="https://picsum.photos/seed/building_facade/800/1000" 
               alt="Parisian Facade" 
               className="relative z-10 w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
             />
          </div>

          {/* Right: Text */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-sm font-sans tracking-couture text-gold mb-6 uppercase">La Maison Prestige</h2>
            <h3 className="font-serif text-4xl md:text-5xl text-noir mb-8 leading-snug">
              Houses crafted as <span className="italic">couture pieces</span>.
            </h3>
            <p className="font-sans text-charcoal/80 leading-relaxed text-lg mb-10 font-light">
              Each home is crafted with the precision of haute couture — bespoke, refined, timeless. 
              We do not simply build; we tailor spaces to the rhythm of light and shadow, 
              stitching together history and modernity.
            </p>

            <div className="mb-12">
              <p className="font-script text-4xl text-noir rotate-[-5deg]">Jean-Pierre Prestige</p>
              <p className="text-xs uppercase tracking-widest text-charcoal mt-2">Founder & Creative Director</p>
            </div>

            <button className="text-xs uppercase tracking-widest border-b border-noir pb-2 hover:text-gold hover:border-gold transition-colors duration-300">
              Our Architectural Philosophy
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};