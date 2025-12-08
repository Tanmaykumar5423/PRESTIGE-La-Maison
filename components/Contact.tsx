import React from 'react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-creme relative">
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="w-px h-24 bg-gold"></div>
      </div>
      
      <div className="container mx-auto px-6 max-w-2xl">
        <div className="text-center mb-16">
          <span className="text-gold text-xs tracking-couture uppercase">Appointment</span>
          <h2 className="font-serif text-4xl mt-4 mb-2">Votre Consultation Privée</h2>
          <p className="font-sans text-xs text-charcoal tracking-widest">By Invitation Only</p>
        </div>

        <form className="space-y-12">
          <div className="group">
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-noir transition-colors">Nom</label>
            <input 
              type="text" 
              className="w-full bg-transparent border-b border-gray-300 py-2 text-xl font-serif focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          <div className="group">
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-noir transition-colors">Email</label>
            <input 
              type="email" 
              className="w-full bg-transparent border-b border-gray-300 py-2 text-xl font-serif focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          <div className="group">
             <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-noir transition-colors">Préférence de Collection</label>
             <select className="w-full bg-transparent border-b border-gray-300 py-2 text-xl font-serif focus:outline-none focus:border-gold transition-colors">
               <option>La Collection Haute Couture</option>
               <option>La Collection Prêt-à-Vivre</option>
               <option>Les Éditions Limitées</option>
             </select>
          </div>

          <div className="group">
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-noir transition-colors">Message</label>
            <textarea 
              rows={3}
              className="w-full bg-transparent border-b border-gray-300 py-2 text-xl font-serif focus:outline-none focus:border-gold transition-colors resize-none"
            ></textarea>
          </div>

          <div className="text-center pt-8">
            <button 
              type="submit" 
              className="bg-noir text-white px-12 py-4 text-xs tracking-[0.25em] uppercase hover:bg-gold hover:text-noir transition-all duration-500"
            >
              Réserver
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};