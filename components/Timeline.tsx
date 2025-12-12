import React from 'react';
import { TIMELINE_DATA } from '../constants';
import { Reveal } from './ui/Reveal';
import { Mic2, Users2, Coffee, Laptop, Trophy, CalendarClock } from 'lucide-react';

const CategoryIcon = ({ category }: { category: string }) => {
  switch (category) {
    case 'Keynote': return <Mic2 size={20} />;
    case 'Panel': return <Users2 size={20} />;
    case 'Networking': return <Coffee size={20} />;
    case 'Workshop': return <Laptop size={20} />;
    case 'Event': return <Trophy size={20} />;
    default: return <CalendarClock size={20} />;
  }
};

const CategoryColor = (category: string) => {
  switch (category) {
    case 'Keynote': return 'text-primary bg-primary/10 border-primary/20';
    case 'Panel': return 'text-secondary bg-secondary/10 border-secondary/20';
    case 'Networking': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    case 'Workshop': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
    case 'Event': return 'text-gold bg-gold/10 border-gold/20';
    default: return 'text-slate-400 bg-slate-800 border-slate-700';
  }
};

export const Timeline: React.FC = () => {
  return (
    <section id="agenda" className="py-24 bg-dark relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 top-1/4 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute right-0 bottom-1/4 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        <Reveal className="text-center mb-20" width="100%">
          <h2 className="text-primary font-semibold tracking-wider uppercase mb-3">Event Schedule</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Summit <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Agenda</span>
          </h3>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A curated roadmap of keynotes, panels, and networking opportunities designed to maximize your summit experience.
          </p>
        </Reveal>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line - Desktop Center / Mobile Left */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/20 md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {TIMELINE_DATA.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <Reveal key={item.id} width="100%">
                  <div className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}>
                    
                    {/* Date/Time Bubble - Mobile: Hidden/Integrated, Desktop: Opposite side */}
                    <div className={`hidden md:flex w-5/12 ${isEven ? 'justify-end pr-12' : 'justify-start pl-12'}`}>
                      <div className="text-right">
                        <div className="text-2xl font-display font-bold text-white mb-1">{item.time}</div>
                        <div className="text-primary font-medium">{item.date} • {item.day}</div>
                      </div>
                    </div>
                    
                    {/* Center Node */}
                    <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-dark border-4 border-dark z-20">
                      <div className={`w-full h-full rounded-full flex items-center justify-center border-2 ${CategoryColor(item.category).split(' ')[2]} bg-dark shadow-[0_0_15px_rgba(59,130,246,0.5)]`}>
                         <div className={`w-3 h-3 rounded-full ${CategoryColor(item.category).split(' ')[0].replace('text-', 'bg-')}`}></div>
                      </div>
                    </div>

                    {/* Content Card */}
                    <div className={`w-full pl-20 md:pl-0 md:w-5/12 ${isEven ? 'md:pl-12' : 'md:pr-12'}`}>
                      <div className="group relative p-6 bg-slate-900/40 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-slate-800/60 hover:border-primary/30 transition-all duration-300">
                        
                        {/* Mobile Time Display */}
                        <div className="md:hidden flex items-center gap-2 mb-4 text-sm text-primary font-semibold">
                          <span>{item.time}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-600"></span>
                          <span>{item.day}</span>
                        </div>

                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${CategoryColor(item.category)} flex items-center gap-2`}>
                            <CategoryIcon category={item.category} />
                            {item.category}
                          </div>
                        </div>

                        <h4 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-slate-400 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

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
