import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MaisonInfo } from './components/MaisonInfo';
import { Collections } from './components/Collections';
import { Atelier } from './components/Atelier';
import { Moodboard } from './components/Moodboard';
import { Amenities } from './components/Amenities';
import { Manifesto } from './components/Manifesto';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-creme font-sans text-noir">
      <Navbar />
      <main>
        <Hero />
        <MaisonInfo />
        <Collections />
        <Atelier />
        <Moodboard />
        <Amenities />
        <Manifesto />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;