import React from 'react';
import { ABOUT_PARAGRAPHS } from '../constants';
import { Reveal } from './ui/Reveal';
import { TrendingUp, BarChart3, Wallet, ArrowUpRight } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-dark relative overflow-hidden">
      {/* Background visual elements to remove empty feel */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Reveal width="100%">
            <h2 className="text-primary font-semibold tracking-wider uppercase mb-3">About The Event</h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              The Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Real Estate Innovation</span>
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </Reveal>
        </div>

        {/* Magazine Style Text Layout (2 Columns) */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 mb-20 text-lg text-slate-400 leading-relaxed text-justify md:text-left">
          <Reveal>
            <div className="space-y-6">
              <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-white first-letter:float-left first-letter:mr-3 first-letter:mt-[-8px]">
                {ABOUT_PARAGRAPHS[0]}
              </p>
              <p>{ABOUT_PARAGRAPHS[1]}</p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="space-y-6">
              <p>{ABOUT_PARAGRAPHS[2]}</p>
              <p className="p-6 bg-slate-900/50 rounded-2xl border-l-4 border-primary italic">
                {ABOUT_PARAGRAPHS[3]}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Stats Grid - 3 Columns with Visual Depth */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Transactions */}
          <Reveal delay={200} className="h-full">
              <div className="glass-card p-8 rounded-3xl border border-white/5 h-full flex flex-col justify-between relative overflow-hidden group hover:border-primary/30 transition-all duration-500">
              <div className="absolute right-0 top-0 opacity-5 transform translate-x-1/4 -translate-y-1/4 group-hover:scale-110 transition-transform duration-700">
                <BarChart3 size={200} />
              </div>
              
              <div className="mb-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <BarChart3 size={28} />
                </div>
                <h4 className="text-slate-400 font-medium uppercase tracking-wide text-sm">Total Transactions</h4>
              </div>

              <div>
                <div className="text-4xl lg:text-5xl font-display font-bold text-white mb-2">84,196+</div>
                <p className="text-xs text-slate-500 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  Recorded in 2021
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Value */}
          <Reveal delay={300} className="h-full">
            <div className="glass-card p-8 rounded-3xl border border-white/5 h-full flex flex-col justify-between relative overflow-hidden group hover:border-secondary/30 transition-all duration-500">
              <div className="absolute right-0 top-0 opacity-5 transform translate-x-1/4 -translate-y-1/4 group-hover:scale-110 transition-transform duration-700">
                <Wallet size={200} />
              </div>

              <div className="mb-8">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-4 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  <Wallet size={28} />
                </div>
                <h4 className="text-slate-400 font-medium uppercase tracking-wide text-sm">Transaction Value</h4>
              </div>
              
              <div>
                <div className="text-4xl lg:text-5xl font-display font-bold text-white mb-2">AED 300bn</div>
                <p className="text-xs text-slate-500 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  Highest in recorded history
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 3: Growth Percentage Bars */}
          <Reveal delay={400} className="h-full">
            <div className="glass-card p-8 rounded-3xl border border-white/5 h-full flex flex-col justify-between relative overflow-hidden group hover:border-gold/30 transition-all duration-500 bg-gradient-to-br from-slate-900/50 to-transparent">
              
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-colors duration-300">
                  <TrendingUp size={28} />
                </div>
                <div className="text-right">
                   <h4 className="text-white font-bold text-lg">Q2 Growth</h4>
                   <p className="text-xs text-slate-500 uppercase tracking-wider">Year over Year</p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Volume Bar */}
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm text-slate-300 font-medium">Volume Increase</span>
                    <span className="text-xl font-bold text-green-400 flex items-center gap-1">
                      +45.86% <ArrowUpRight size={16} />
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-blue-400 w-[45%] rounded-full relative group-hover:animate-[shimmer_2s_infinite]">
                      <div className="absolute inset-0 bg-white/20 skew-x-[-20deg] animate-[shine_1.5s_infinite]" />
                    </div>
                  </div>
                </div>

                {/* Value Bar */}
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm text-slate-300 font-medium">Value Increase</span>
                    <span className="text-xl font-bold text-green-400 flex items-center gap-1">
                      +61.56% <ArrowUpRight size={16} />
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-secondary to-purple-400 w-[61%] rounded-full relative group-hover:animate-[shimmer_2s_infinite]">
                      <div className="absolute inset-0 bg-white/20 skew-x-[-20deg] animate-[shine_1.5s_infinite]" />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};