import React from 'react';

export const Atelier: React.FC = () => {
  return (
    <section id="atelier" className="py-24 bg-noir text-creme relative">
      <div className="container mx-auto px-6 flex flex-col md:flex-row">
        
        {/* Sticky Title for Desktop */}
        <div className="w-full md:w-1/3 md:sticky md:top-32 h-fit mb-12 md:mb-0 pr-8">
           <span className="text-gold text-xs tracking-couture uppercase mb-4 block">The Atelier</span>
           <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">
             Behind the <br /> <span className="italic text-gray-400">Craft</span>
           </h2>
           <p className="font-sans text-gray-400 text-sm leading-7">
             Every detail is hand-finished, every curve is sculpted, every texture meticulously chosen. 
             This is architecture as artisanal craftsmanship.
           </p>
        </div>

        {/* Scrolling Imagery */}
        <div className="w-full md:w-2/3 grid grid-cols-1 gap-16 md:gap-32">
          {[
            { title: "Ornate Moldings", desc: "Plasterwork sculpted by master artisans.", img: "https://picsum.photos/seed/molding/800/500" },
            { title: "Ironwork Balconies", desc: "Forged in fire, finished with elegance.", img: "https://picsum.photos/seed/iron/800/500" },
            { title: "Hand-Finished Wood", desc: "Oak sourced from ancient French forests.", img: "https://picsum.photos/seed/wood/800/500" },
          ].map((item, idx) => (
            <div key={idx} className="group">
              <div className="overflow-hidden mb-6 relative">
                 <img 
                   src={item.img} 
                   alt={item.title} 
                   className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-1000"
                 />
                 <div className="absolute inset-0 border-[1px] border-white/10 m-4 transform scale-95 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-700"></div>
              </div>
              <h3 className="font-serif text-2xl mb-2">{item.title}</h3>
              <div className="h-px w-12 bg-gold mb-3 group-hover:w-24 transition-all duration-500"></div>
              <p className="font-sans text-xs text-gray-400 uppercase tracking-widest">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};