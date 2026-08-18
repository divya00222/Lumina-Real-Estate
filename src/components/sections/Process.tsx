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
    <Section variant="white" id="process" className="py-32 md:py-48">
      <Container>
        <div className="mb-32">
          <Reveal direction="right">
            <span className="inline-block text-xs uppercase tracking-[0.6em] text-brand-navy/40 mb-8 font-bold">
              The Journey
            </span>
          </Reveal>
          <Reveal delay={0.2}>
            <h2 className="text-5xl md:text-6xl lg:text-8xl mb-12 max-w-5xl leading-[1.05] tracking-tight text-brand-navy">
              Architecture as a <br />
              <span className="italic font-normal">Meticulous Process</span>.
            </h2>
          </Reveal>
        </div>

        {/* Desktop Editorial Timeline */}
        <div className="hidden lg:grid grid-cols-5 gap-0 relative">
          {steps.map((step, i) => (
            <div key={`step-${step.id}`} className="group">
              {/* Connector & Circle Row */}
              <div className="flex items-center mb-16 relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.05 }}
                  className="relative z-10 w-[72px] h-[72px] shrink-0 rounded-full bg-white border border-brand-accent shadow-premium flex items-center justify-center transition-all duration-500 group-hover:border-brand-navy group-hover:shadow-premium-lg cursor-default"
                >
                  <span className="text-xl font-sans font-medium tracking-tight text-brand-navy">{step.id}</span>
                </motion.div>
                
                {i < steps.length - 1 && (
                  <div className="flex-1 h-px bg-brand-navy/5 relative mx-0 overflow-hidden">
                    <motion.div 
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ delay: 0.3 + i * 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 bg-brand-navy/20 origin-left group-hover:bg-brand-navy/40 transition-colors duration-500"
                    />
                  </div>
                )}
              </div>

              {/* Text Content */}
              <div className="pr-12">
                <Reveal delay={0.4 + i * 0.1} direction="up">
                  <motion.h4 
                    whileHover={{ y: -4 }}
                    className="text-3xl font-display text-brand-navy mb-6 transition-transform duration-300 cursor-default"
                  >
                    {step.title}
                  </motion.h4>
                </Reveal>
                <Reveal delay={0.5 + i * 0.1} direction="up">
                  <p className="text-brand-navy/50 text-[16px] leading-relaxed font-light max-w-[260px]">
                    {step.description}
                  </p>
                </Reveal>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden space-y-16 relative">
          {steps.map((step, i) => (
            <div key={`mobile-${step.id}`} className="flex gap-10">
              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 rounded-full bg-white border border-brand-accent shadow-sm flex items-center justify-center relative z-10 shrink-0"
                >
                  <span className="text-base font-bold text-brand-navy">{step.id}</span>
                </motion.div>
                
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 bg-brand-navy/10 my-4 relative overflow-hidden">
                    <motion.div 
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2, duration: 0.8 }}
                      className="absolute inset-0 bg-brand-navy/30 origin-top"
                    />
                  </div>
                )}
              </div>
              
              <div className="pt-2 pb-12">
                <Reveal direction="up" delay={0.1}>
                  <h4 className="text-3xl font-display mb-6 text-brand-navy">{step.title}</h4>
                </Reveal>
                <Reveal direction="up" delay={0.2}>
                  <p className="text-brand-navy/50 text-base leading-relaxed font-light">
                    {step.description}
                  </p>
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
