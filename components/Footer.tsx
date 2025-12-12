import React from 'react';
import { Mail, Phone, Linkedin, Twitter, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-slate-900 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-4">
            <h3 className="font-display font-bold text-2xl text-white">ME PROPTECH</h3>
            <p className="text-slate-400 text-sm">
              Embracing Proptech to drive Innovation in Real Estate. The region's premier technology summit.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#about" className="hover:text-primary transition-colors">About Event</a></li>
              <li><a href="#why-attend" className="hover:text-primary transition-colors">Why Attend</a></li>
              <li><a href="#topics" className="hover:text-primary transition-colors">Agenda</a></li>
              <li><a href="#sponsorship" className="hover:text-primary transition-colors">Sponsorship</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-primary" />
                <span>+91 987 654 3210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-primary" />
                <span>abdc@gmail.com</span>
              </li>
              <li>
                <span className="block text-xs text-slate-500 mt-2">Dubai, UAE</span>
              </li>
            </ul>
          </div>

          <div>
             <h4 className="font-bold text-white mb-6">Newsletter</h4>
             <p className="text-slate-400 text-sm mb-4">Subscribe for updates.</p>
             <form className="flex gap-2">
               <input 
                 type="email" 
                 placeholder="Email" 
                 className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-primary w-full"
               />
               <button className="bg-primary px-4 py-2 rounded-lg text-white font-bold hover:bg-blue-600 transition-colors">
                 Go
               </button>
             </form>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 text-center text-xs text-slate-600">
          <p>© 2023 Middle East Proptech Innovation Summit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};