import React from 'react';
import { Calendar, MapPin, ArrowDown } from 'lucide-react';
import { HERO_CONTENT } from '../constants';

interface HeroProps {
  onRegisterClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRegisterClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay z-10" />
        <div className="w-full h-full bg-hero-pattern bg-cover bg-center opacity-60 transform scale-105 animate-[pulse_10s_ease-in-out_infinite_alternate]" />
      </div>

      <div className="container relative z-20 px-6 mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass-card text-primary text-sm font-medium tracking-wide animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Premier Real Estate Technology Event
        </div>

        <h1 className="max-w-4xl mx-auto mb-6 text-5xl md:text-7xl font-display font-bold leading-tight text-white animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
            {HERO_CONTENT.title}
          </span>
        </h1>

        <p className="max-w-2xl mx-auto mb-10 text-xl md:text-2xl text-slate-300 font-light animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          {HERO_CONTENT.tagline}
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          <div className="flex items-center gap-2 text-slate-200 glass-card px-6 py-3 rounded-xl">
            <Calendar className="text-primary" size={20} />
            <span className="font-medium">{HERO_CONTENT.date}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-200 glass-card px-6 py-3 rounded-xl">
            <MapPin className="text-secondary" size={20} />
            <span className="font-medium">{HERO_CONTENT.location}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
          <button
            onClick={onRegisterClick}
            className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-bold text-lg shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:shadow-[0_0_50px_rgba(59,130,246,0.7)] transition-all hover:scale-105 active:scale-95"
          >
            Register Now
          </button>
          <a
            href="#about"
            className="px-8 py-4 glass-card rounded-xl text-white font-semibold text-lg hover:bg-white/10 transition-all border border-white/10 hover:border-white/20"
          >
            Learn More
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500">
        <ArrowDown size={24} />
      </div>
    </section>
  );
};