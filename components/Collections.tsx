import React from 'react';
import { COLLECTIONS } from '../constants';

export const Collections: React.FC = () => {
  return (
    <section id="collections" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-charcoal">The Collection</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-noir">Les Résidences Couture</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COLLECTIONS.map((collection, index) => (
            <div key={collection.id} className="group cursor-pointer">
              <div className="relative overflow-hidden h-[600px] mb-6">
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 z-10" />
                <img 
                  src={collection.image} 
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                />
                <div className="absolute bottom-6 left-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <span className="text-white text-xs tracking-widest border border-white px-3 py-1">VIEW LOOKBOOK</span>
                </div>
              </div>
              
              <div className="text-center md:text-left">
                 <span className="text-[10px] tracking-widest text-gold uppercase block mb-2">{collection.tagline}</span>
                 <h3 className="font-serif text-2xl mb-3 group-hover:text-gold transition-colors duration-300">{collection.title}</h3>
                 <p className="font-sans text-sm text-gray-500 leading-relaxed max-w-xs mx-auto md:mx-0">
                   {collection.description}
                 </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};