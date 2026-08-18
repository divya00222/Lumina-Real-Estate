import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import Container from '../ui/Container';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

const testimonials = [
  {
    id: 1,
    quote: "Lumina didn't just find us a house; they secured an architectural masterpiece that perfectly mirrors our lifestyle. Their eye for detail is unparalleled in the luxury market.",
    name: "Alexander Sterling",
    location: "The Azure Penthouse, Kensington",
    rating: 5
  },
  {
    id: 2,
    quote: "The process was as refined as the properties themselves. From initial consultation to handover, the Lumina team demonstrated absolute professionalism and discretion.",
    name: "Elena Rossi",
    location: "Modernist Retreat, Malibu",
    rating: 5
  },
  {
    id: 3,
    quote: "In thirty years of real estate investment, I have never encountered a firm with such a rigorous standard for architectural integrity and long-term value.",
    name: "Dr. Jonathan Vance",
    location: "The Obsidian Pavilion, Reykjavik",
    rating: 5
  }
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      next();
    }, 5000);

    return () => clearInterval(interval);
  }, [next, isPaused]);

  return (
    <Section variant="navy" id="testimonials" className="relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 translate-x-20" />
      
      <Container>
        <div 
          className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="lg:col-span-4">
            <Reveal direction="right">
              <span className="inline-block text-xs uppercase tracking-[0.4em] text-white/40 mb-6 font-bold">
                Client Voices
              </span>
            </Reveal>
            <Reveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-8">
                The Lumina <br />
                <span className="italic">Experience</span>.
              </h2>
            </Reveal>
            
            <div className="flex gap-4 mt-12">
              <button 
                onClick={prev}
                className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-brand-navy transition-all duration-500"
                aria-label="Previous testimonial"
              >
                <ArrowLeft size={20} />
              </button>
              <button 
                onClick={next}
                className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-brand-navy transition-all duration-500"
                aria-label="Next testimonial"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 relative">
            <div className="absolute -top-10 -left-10 text-white/5">
              <Quote size={120} strokeWidth={1} />
            </div>
            
            <div className="min-h-[400px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-8"
                >
                  <p className="text-2xl md:text-3xl lg:text-4xl font-display text-white leading-relaxed italic">
                    "{testimonials[active].quote}"
                  </p>
                  
                  <div className="pt-8 border-t border-white/10">
                    <h4 className="text-xl text-white font-display">{testimonials[active].name}</h4>
                    <p className="text-white/40 text-xs uppercase tracking-widest font-bold mt-1">
                      Purchased: {testimonials[active].location}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Indicators */}
            <div className="flex gap-3 mt-12">
              {testimonials.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-1 transition-all duration-500 ${
                    active === i ? 'w-12 bg-white' : 'w-4 bg-white/20'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
