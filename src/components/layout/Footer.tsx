import React from 'react';
import Container from '../ui/Container';
import { Instagram, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white pt-32 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Subtle Architectural Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-white" />
        <div className="absolute top-0 left-2/4 w-px h-full bg-white" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-white" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white flex items-center justify-center">
                <div className="w-5 h-5 border border-brand-navy rotate-45" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tighter uppercase">Lumina</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm">
              Defining the global standard for architectural excellence. We curate landmarks that transcend time and challenge the boundaries of luxury living.
            </p>
            <div className="flex gap-5">
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-white hover:text-brand-navy transition-all duration-500">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-white hover:text-brand-navy transition-all duration-500">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-white hover:text-brand-navy transition-all duration-500">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Nav Links Columns */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">Properties</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Residential</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Commercial</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Penthouses</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Private Estates</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Architects</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Insights</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">Resources</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Investment</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Newsroom</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Sitemap</a></li>
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">Advisory</h4>
            <div className="space-y-6">
              <p className="text-white/50 text-xs leading-relaxed">
                Receive curated insights on architectural real estate.
              </p>
              <div className="relative group">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:outline-none focus:border-white transition-colors"
                />
                <button className="absolute right-0 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors">
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.2em]">
            © {currentYear} Lumina Architectural Estates. All rights reserved.
          </p>
          <div className="flex gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
