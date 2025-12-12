import React from 'react';
import { TOPICS } from '../constants';
import { Reveal } from './ui/Reveal';

export const Topics: React.FC = () => {
  return (
    <section id="topics" className="py-24 bg-dark relative">
      <div className="container mx-auto px-6">
        <Reveal className="mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Topic Highlights</h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Explore the critical themes driving the digital transformation of the real estate industry.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOPICS.map((topic, index) => (
            <Reveal key={topic.id} delay={index * 50}>
              <div className="group h-full p-8 rounded-2xl border border-slate-800 bg-slate-900/30 hover:bg-slate-800/50 hover:border-primary/30 transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <span className="text-6xl font-display font-bold text-white">
                    {index + 1 < 10 ? `0${index + 1}` : index + 1}
                  </span>
                </div>
                
                <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-primary uppercase bg-primary/10 rounded-full">
                  {topic.category}
                </div>
                <h3 className="text-xl font-semibold text-white group-hover:text-primary transition-colors">
                  {topic.title}
                </h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};