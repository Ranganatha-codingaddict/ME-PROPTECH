
import React from 'react';
import { WHO_WILL_MEET, INDUSTRIES, WHY_ATTEND } from '../constants';
import { Reveal } from './ui/Reveal';
import { Star, Zap, Users, Lightbulb, Target } from 'lucide-react';

const WHY_ATTEND_ICONS = [Lightbulb, Users, Target, Zap, Star];

export const Features: React.FC = () => {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 space-y-32">
        
        {/* Who Will You Meet */}
        <div>
          <Reveal className="text-center mb-16" width="100%">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Who Will You Meet?</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHO_WILL_MEET.map((item, index) => (
              <Reveal key={item.id} delay={index * 100}>
                <div className="glass-card p-6 rounded-2xl hover:bg-white/5 transition-colors group cursor-default border border-white/5 hover:border-primary/30 h-full flex items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shrink-0">
                      {item.icon && <item.icon size={24} />}
                    </div>
                    <span className="text-lg font-medium text-slate-200">{item.text}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Industries Covered - Transformed to Full Grid */}
        <div>
          <Reveal className="text-center mb-16" width="100%">
             <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Industries Covered</h2>
             <p className="text-slate-400 text-lg max-w-3xl mx-auto">
               Our summit brings together a diverse ecosystem of professionals reshaping the real estate landscape through technology.
             </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((item, index) => (
              <Reveal key={item.id} delay={index * 100}>
                <div className="group relative p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-secondary/50 transition-all duration-300 hover:bg-slate-900/60 overflow-hidden h-full">
                  {/* Hover Glow */}
                  <div className="absolute -right-10 -top-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-all duration-500" />
                  
                  <div className="relative z-10 flex flex-col items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform duration-300 border border-white/5">
                      {item.icon && <item.icon size={28} />}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-secondary transition-colors">{item.text}</h3>
                      <p className="text-sm text-slate-500">Key stakeholders driving the proptech revolution.</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Why Attend (Grid Layout) */}
        <div id="why-attend">
          <Reveal className="text-center mb-16" width="100%">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Why Attend?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Discover strategies to tap into the potential of tech-driven management, handling, and monetization of real estate assets.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WHY_ATTEND.map((reason, index) => {
              const Icon = WHY_ATTEND_ICONS[index % WHY_ATTEND_ICONS.length];
              return (
                <Reveal key={reason.id} delay={index * 100} className="h-full">
                  <div className="glass-card p-8 rounded-3xl h-full border border-white/5 hover:border-primary/50 hover:bg-slate-900/80 transition-all duration-300 group hover:-translate-y-2 flex flex-col">
                    <div className="mb-6 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary group-hover:text-white group-hover:from-primary group-hover:to-secondary transition-all duration-300 shadow-lg shadow-primary/5">
                      <Icon size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                      {reason.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
