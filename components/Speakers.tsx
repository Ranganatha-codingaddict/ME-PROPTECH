import React from 'react';
import { SPEAKERS } from '../constants';
import { Reveal } from './ui/Reveal';
import { Linkedin, Twitter, Building2 } from 'lucide-react';

export const Speakers: React.FC = () => {
  return (
    <section id="speakers" className="py-24 bg-dark relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <Reveal className="text-center mb-16" width="100%">
          <h2 className="text-primary font-semibold tracking-wider uppercase mb-2">Industry Leaders</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Distinguished <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Speakers</span>
          </h3>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Hear from the visionaries and pioneers who are reshaping the real estate landscape through technology and innovation.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
          {SPEAKERS.map((speaker, index) => (
            <Reveal key={speaker.id} delay={index * 100}>
              <div className="group relative h-full">
                {/* Hover gradient border effect */}
                <div className="absolute -inset-[1px] bg-gradient-to-b from-primary/50 to-secondary/50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                
                <div className="relative rounded-3xl overflow-hidden glass-card border-white/5 h-full flex flex-col transition-transform duration-300 group-hover:-translate-y-1 shadow-2xl">
                  
                  {/* Image Container - Larger fixed height for consistency and impact */}
                  <div className="relative h-[400px] w-full overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent z-10" />
                    <img 
                      src={speaker.image} 
                      alt={speaker.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0" 
                    />
                    
                    {/* Social Overlay */}
                    <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                      <a href="#" className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-primary transition-all">
                        <Linkedin size={20} />
                      </a>
                      <a href="#" className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-secondary transition-all">
                        <Twitter size={20} />
                      </a>
                    </div>
                  </div>

                  {/* Text Content - Overlapping the image */}
                  <div className="p-8 relative z-20 -mt-24">
                     <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-2xl shadow-xl transition-colors hover:bg-slate-900/90">
                        <h4 className="text-2xl md:text-3xl font-display font-bold text-white mb-4 group-hover:text-primary transition-colors">
                          {speaker.name}
                        </h4>
                        
                        <div className="space-y-4">
                          {/* Distinct Role Badge */}
                          <div className="inline-flex">
                             <div className="px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30">
                                <p className="text-sm font-bold text-primary uppercase tracking-wider">
                                  {speaker.role}
                                </p>
                             </div>
                          </div>
                          
                          {/* Distinct Company Line */}
                          <div className="flex items-center gap-3 text-slate-300 border-t border-white/10 pt-4">
                            <Building2 size={20} className="shrink-0 text-secondary" />
                            <p className="text-lg font-medium truncate">
                              {speaker.company}
                            </p>
                          </div>
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};