import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Container from '../ui/Container';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';

export default function FinalCTA() {
  const containerRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.6, 0.4]);

  return (
    <section ref={containerRef} className="relative min-h-[80vh] flex items-center overflow-hidden bg-brand-navy">
      {/* Background Image with subtle effect */}
      <motion.div 
        style={{ scale }}
        className="absolute inset-0 z-0"
      >
        <motion.div style={{ opacity }} className="absolute inset-0 bg-brand-navy z-10" />
        <img 
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Architecture" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <Container className="relative z-20 text-center py-20">
        <div className="max-w-4xl mx-auto">
          <Reveal direction="down" className="mx-auto">
            <span className="inline-block text-xs uppercase tracking-[0.5em] text-white/50 mb-8 font-bold">
              Begin Your Journey
            </span>
          </Reveal>
          
          <Reveal delay={0.2} className="mx-auto">
            <h2 className="text-5xl md:text-7xl lg:text-8xl text-white font-display mb-10 leading-[1.1]">
              Let’s Find Your <br />
              <span className="italic">Next Address</span>.
            </h2>
          </Reveal>
          
          <Reveal delay={0.4} className="mx-auto">
            <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-2xl mx-auto">
              Our curators are ready to guide you through a selection of the world's most exceptional architectural landmarks.
            </p>
          </Reveal>
          
          <Reveal delay={0.6} className="mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Button variant="white" size="lg" className="w-full md:w-auto">
                Schedule a Consultation
              </Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/5 w-full md:w-auto">
                Contact Advisory Team
              </Button>
            </div>
          </Reveal>
          
          <Reveal delay={0.8} className="mx-auto">
            <div className="mt-20 pt-10 border-t border-white/5 flex flex-wrap justify-center gap-x-12 gap-y-6">
              <div className="text-center">
                <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold mb-2">London</p>
                <p className="text-white text-sm">+44 (0) 20 7946 0000</p>
              </div>
              <div className="text-center">
                <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold mb-2">New York</p>
                <p className="text-white text-sm">+1 (212) 555-0123</p>
              </div>
              <div className="text-center">
                <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold mb-2">Tokyo</p>
                <p className="text-white text-sm">+81 3-5555-0123</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
