import React from 'react';
import { AMENITIES } from '../constants';
import { ArrowRight } from 'lucide-react';

export const Amenities: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 mb-12 flex items-end justify-between">
        <div>
          <span className="text-xs font-sans tracking-couture text-gold uppercase block mb-3">Lifestyle</span>
          <h2 className="font-serif text-4xl md:text-5xl text-noir">Couture Amenities</h2>
        </div>
        <div className="hidden md:flex items-center space-x-2 text-xs uppercase tracking-widest text-charcoal">
          <span>Swipe to explore</span>
          <ArrowRight size={16} />
        </div>
      </div>

      {/* Slider */}
      <div className="flex overflow-x-auto space-x-6 pb-12 px-6 md:px-12 scrollbar-hide">
        {AMENITIES.map((amenity) => (
          <div key={amenity.id} className="min-w-[85vw] md:min-w-[40vw] relative group">
            <div className="relative h-[500px] w-full overflow-hidden">
              <img 
                src={amenity.image} 
                alt={amenity.title}
                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
              />
              <div className="absolute inset-0 border-[0.5px] border-white/20 m-6"></div>
            </div>
            <div className="mt-6 flex justify-between items-center">
              <h3 className="font-serif text-2xl italic text-noir">{amenity.title}</h3>
              <span className="text-xs font-bold text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500">0{amenity.id}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};