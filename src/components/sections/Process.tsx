import React from 'react';
import { motion } from 'motion/react';
import Container from '../ui/Container';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

const steps = [
  { 
    id: '01', 
    title: 'Discover', 
    description: 'Initial consultation to understand your architectural aspirations and lifestyle requirements.' 
  },
  { 
    id: '02', 
    title: 'Select', 
    description: 'A curated viewing of our global portfolio, identifying the coordinates that resonate with you.' 
  },
  { 
    id: '03', 
    title: 'Design', 
    description: 'Bespoke architectural refinement and interior curation by our world-class design studio.' 
  },
  { 
    id: '04', 
    title: 'Build', 
    description: 'Precision construction management utilizing exceptional materials and master craftsmanship.' 
  },
  { 
    id: '05', 
    title: 'Move In', 
    description: 'The final handover of your architectural legacy, ready for its first chapter.' 
  },
];

export default function Process() {
  return (
    <Section variant="gray" id="process">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-24">
          <Reveal direction="down" className="mx-auto">
            <span className="inline-block text-xs uppercase tracking-[0.4em] text-brand-navy/40 mb-6 font-bold">
              The Journey
            </span>
          </Reveal>
          <Reveal delay={0.2} className="mx-auto">
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8">
              How We Create <br />
              <span className="italic">Enduring Excellence</span>.
            </h2>
          </Reveal>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-brand-navy/10 -translate-y-1/2 overflow-hidden">
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="w-full h-full bg-brand-navy origin-left opacity-30"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-8">
            {steps.map((step, i) => (
              <Reveal key={step.id} delay={0.2 + i * 0.1} className="relative z-10">
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left group">
                  {/* Step ID / Marker */}
                  <div className="w-16 h-16 rounded-full bg-white border border-brand-accent flex items-center justify-center mb-8 group-hover:bg-brand-navy group-hover:text-white transition-all duration-500 shadow-sm">
                    <span className="text-sm font-bold tracking-widest">{step.id}</span>
                  </div>
                  
                  <h4 className="text-2xl font-display mb-4 group-hover:italic transition-all">{step.title}</h4>
                  <p className="text-brand-navy/50 text-sm leading-relaxed font-light max-w-[200px] mx-auto lg:mx-0">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
