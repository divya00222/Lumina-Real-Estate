import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Clock, Calendar } from 'lucide-react';
import Container from '../ui/Container';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

const articles = [
  {
    id: 1,
    category: 'Architecture',
    title: 'The Evolution of Minimalist Concrete in Urban Landscapes',
    date: 'Aug 14, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 2,
    category: 'Investment',
    title: 'Global Real Estate: Navigating High-End Markets in 2026',
    date: 'Aug 10, 2026',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 3,
    category: 'Design',
    title: 'Sustainable Luxury: Merging Ecology with High-End Living',
    date: 'Aug 05, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200'
  }
];

export default function Insights() {
  return (
    <Section variant="white" id="insights">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <Reveal direction="right">
              <span className="inline-block text-xs uppercase tracking-[0.4em] text-brand-navy/40 mb-6 font-bold">
                Lumina Journal
              </span>
            </Reveal>
            <Reveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
                Architectural <span className="italic">Insights</span>.
              </h2>
            </Reveal>
          </div>
          
          <Reveal delay={0.4}>
            <a href="#" className="inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-navy hover:gap-6 transition-all duration-500">
              View All Articles <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {articles.map((article, i) => (
            <Reveal key={article.id} delay={0.2 + i * 0.1}>
              <a href="#" className="group block space-y-6">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <motion.img 
                    src={article.image} 
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-brand-navy/0 group-hover:bg-brand-navy/20 transition-colors duration-500" />
                  
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 bg-white text-brand-navy text-[9px] font-bold uppercase tracking-widest">
                      {article.category}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-brand-navy/40">
                    <span className="flex items-center gap-2">
                      <Calendar size={12} /> {article.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock size={12} /> {article.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-display leading-tight group-hover:italic transition-all duration-500 group-hover:translate-x-2">
                    {article.title}
                  </h3>
                  
                  <div className="pt-4 flex items-center gap-2 text-brand-navy opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    <span className="text-[10px] font-bold uppercase tracking-widest">Read Article</span>
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
