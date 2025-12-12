import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Features } from './components/Features';
import { Speakers } from './components/Speakers';
import { Topics } from './components/Topics';
import { Timeline } from './components/Timeline';
import { Sponsorship } from './components/Sponsorship';
import { Footer } from './components/Footer';
import { Modal } from './components/ui/Modal';

function App() {
  const [isRegisterOpen, setRegisterOpen] = useState(false);

  const openModal = () => setRegisterOpen(true);
  const closeModal = () => setRegisterOpen(false);

  return (
    <div className="min-h-screen bg-dark text-slate-200">
      <Navbar onRegisterClick={openModal} />
      
      <main>
        <Hero onRegisterClick={openModal} />
        <About />
        <Features />
        <Speakers />
        <Timeline />
        <Topics />
        <Sponsorship onContactClick={openModal} />
      </main>

      <Footer />

      <Modal 
        isOpen={isRegisterOpen} 
        onClose={closeModal} 
        title="Register Interest"
      >
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <p className="text-sm text-slate-400 mb-4">
            Join the Middle East Proptech Innovation Summit 2023. Fill out the form below to secure your spot.
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase">First Name</label>
              <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors" placeholder="John" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase">Last Name</label>
              <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors" placeholder="Doe" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase">Work Email</label>
            <input type="email" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors" placeholder="john@company.com" />
          </div>

          <div className="space-y-2">
             <label className="text-xs font-semibold text-slate-300 uppercase">Job Title</label>
             <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase">Company</label>
            <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors" />
          </div>

          <div className="pt-4">
            <button className="w-full py-4 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-bold text-lg hover:shadow-lg hover:shadow-primary/25 transition-all active:scale-95">
              Submit Registration
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default App;