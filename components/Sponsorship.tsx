
import React from 'react';
import { SPONSOR_REASONS } from '../constants';
import { Reveal } from './ui/Reveal';
import { Target, Users2, Mic2, Phone, Mail, Globe, ArrowRight, TrendingUp, Award } from 'lucide-react';

const icons = [Mic2, Users2, Target];

export const Sponsorship: React.FC<{ onContactClick: () => void }> = ({ onContactClick }) => {
  return (
    <section id="sponsorship" className="py-24 relative overflow-hidden bg-dark">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-20 pointer-events-none">
         <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary blur-[120px] rounded-full" />
         <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary blur-[120px] rounded-full" />
      </div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] pointer-events-none"></div>
      
      <div className="container relative z-10 mx-auto px-6">
        
        {/* Section Header */}
        <Reveal className="text-center max-w-4xl mx-auto mb-20" width="100%">
          <span className="text-primary font-semibold tracking-wider uppercase mb-3 block">Partnership Opportunities</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Brand Presence</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Engage with the elite of the Real Estate world. Position your solutions in front of the decision-makers shaping the future of Proptech.
          </p>
        </Reveal>

        {/* Value Proposition Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {SPONSOR_REASONS.map((reason, idx) => {
            const Icon = icons[idx];
            return (
              <Reveal key={idx} delay={idx * 150} className="h-full">
                <div className="group h-full p-8 md:p-10 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-primary/30 hover:bg-slate-900/60 transition-all duration-500 flex flex-col items-center text-center relative overflow-hidden">
                  
                  {/* Hover Glow */}
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="w-20 h-20 rounded-2xl bg-slate-800/50 border border-white/5 flex items-center justify-center text-white mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:border-primary transition-all duration-300 shadow-2xl relative z-10">
                    <Icon size={36} strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 relative z-10">{reason.title}</h3>
                  <p className="text-slate-400 leading-relaxed relative z-10">
                    {reason.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Stats Strip */}
        <Reveal className="mb-20" width="100%">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 bg-slate-900/50 backdrop-blur-sm border border-white/5 rounded-3xl overflow-hidden">
             
             <div className="p-8 flex items-center justify-center gap-4 group">
                <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                  <Globe size={32} />
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-white">30+</div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">Countries Represented</div>
                </div>
             </div>

             <div className="p-8 flex items-center justify-center gap-4 group">
                <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                  <Award size={32} />
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-white">85%</div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">C-Level Executives</div>
                </div>
             </div>

             <div className="p-8 flex items-center justify-center gap-4 group">
                <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400">
                  <TrendingUp size={32} />
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-white">ROI</div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">Driven Opportunities</div>
                </div>
             </div>

          </div>
        </Reveal>

        {/* Contact / CTA Panel */}
        <Reveal width="100%">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 to-slate-900 border border-white/10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-10">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />

            <div className="relative z-10 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Secure Your Sponsorship</h3>
              <p className="text-slate-400 mb-6">Contact our team today to discuss bespoke packages.</p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
                <a href="tel:+919876543210" className="flex items-center gap-3 text-white hover:text-primary transition-colors group">
                  <div className="p-2 bg-white/5 rounded-full group-hover:bg-primary/20 transition-colors">
                    <Phone size={20} />
                  </div>
                  <span className="font-medium">+91 987 654 3210</span>
                </a>
                <a href="mailto:abdc@gmail.com" className="flex items-center gap-3 text-white hover:text-primary transition-colors group">
                   <div className="p-2 bg-white/5 rounded-full group-hover:bg-primary/20 transition-colors">
                    <Mail size={20} />
                  </div>
                  <span className="font-medium">abdc@gmail.com</span>
                </a>
              </div>
            </div>

            <div className="relative z-10">
              <button 
                onClick={onContactClick}
                className="group px-8 py-4 bg-white text-dark rounded-xl font-bold text-lg hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] active:scale-95 flex items-center gap-3"
              >
                Download Brochure
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
};
