import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-noir text-white pt-24 pb-12 border-t border-white/10">
      <div className="container mx-auto px-6 text-center">
        
        {/* Logo */}
        <h2 className="text-3xl font-serif font-bold tracking-widest mb-6">PRESTIGE</h2>
        
        <p className="text-[10px] uppercase tracking-[0.3em] text-gold mb-12">
          Maison d’Architecture Parisienne Depuis 2025
        </p>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-16 text-xs uppercase tracking-widest text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Press</a>
          <a href="#" className="hover:text-white transition-colors">Legal</a>
        </div>

        {/* Bottom */}
        <div className="text-[10px] text-gray-600 font-sans">
          © 2025 PRESTIGE MAISON. PARIS. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
};