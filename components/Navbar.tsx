import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-700 ease-in-out ${
        isScrolled ? 'bg-creme/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className={`text-2xl font-serif tracking-widest font-bold transition-colors duration-500 ${isScrolled ? 'text-noir' : 'text-white'}`}>
          PRESTIGE
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-12">
          {['Maison', 'Collections', 'Atelier', 'Contact'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-xs uppercase tracking-couture hover:text-gold transition-colors duration-300 ${
                isScrolled ? 'text-noir' : 'text-white'
              }`}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileOpen(!isMobileOpen)} className={isScrolled ? 'text-noir' : 'text-white'}>
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileOpen && (
        <div className="absolute top-0 left-0 w-full h-screen bg-noir text-creme flex flex-col items-center justify-center space-y-8 z-40">
           {['Maison', 'Collections', 'Atelier', 'Contact'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMobileOpen(false)}
              className="text-2xl font-serif italic"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};