import React from 'react';

export const Manifesto: React.FC = () => {
  return (
    <section className="py-32 bg-noir text-white text-center flex flex-col items-center justify-center">
      <div className="max-w-3xl px-6 space-y-12">
        <p className="font-serif text-3xl md:text-5xl leading-relaxed opacity-90">
          “Architecture is our <span className="italic text-gold">Fabric</span>. <br/>
          Light is our <span className="italic text-gold">Thread</span>. <br/>
          Elegance is our <span className="italic text-gold">Craft</span>.”
        </p>

        <div className="w-16 h-px bg-white/20 mx-auto"></div>

        <p className="font-sans text-sm tracking-[0.2em] uppercase text-gray-400">
          We design homes the way haute couture designs dreams.
        </p>
      </div>
    </section>
  );
};