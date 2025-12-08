import React from 'react';
import { MOODBOARD_ITEMS } from '../constants';

export const Moodboard: React.FC = () => {
  return (
    <section className="py-24 bg-creme">
      <div className="container mx-auto px-6 text-center mb-16">
        <h2 className="font-serif text-4xl mb-4">The Parisian Silhouette</h2>
        <p className="font-sans text-sm tracking-widest text-charcoal">Inspired by the city where art and fashion share a heartbeat.</p>
      </div>

      <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 h-auto md:h-[300px]">
        {MOODBOARD_ITEMS.map((item) => (
          <div key={item.id} className="relative h-[300px] group overflow-hidden cursor-crosshair">
            <img 
              src={item.image} 
              alt={item.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-noir/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-4 text-center">
              <div>
                <span className="block text-gold font-serif italic text-2xl mb-2">{item.alt}</span>
                <span className="text-[10px] text-white uppercase tracking-widest border-t border-white/30 pt-2 inline-block">
                  {item.hoverText}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};