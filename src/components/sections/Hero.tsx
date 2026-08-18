import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Container from '../ui/Container';
import Button from '../ui/Button';

export default function Hero() {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 500], [0, 150]);
  const scaleParallax = useTransform(scrollY, [0, 500], [1, 1.1]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const lineVariants = {
    hidden: { opacity: 0, y: "100%" },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-navy">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y: yParallax, scale: scaleParallax }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-brand-navy/40 z-10" />
        <motion.img
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000"
          alt="Premium Architecture"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <Container className="relative z-20 pt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-white/70 font-bold">
              <span className="w-8 h-px bg-white/30" />
              Exquisite Living Spaces
            </span>
          </motion.div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white leading-[1.05] mb-10 overflow-hidden">
            <motion.span variants={lineVariants} className="block">
              Spaces Designed for
            </motion.span>
            <motion.span variants={lineVariants} className="block italic">
              the Way You Live.
            </motion.span>
          </h1>

          {/* Description */}
          <motion.p 
            variants={itemVariants}
            className="text-white/60 text-lg md:text-xl max-w-xl mb-12 font-light leading-relaxed"
          >
            Lumina curates high-end architectural residences that challenge conventions. We believe in extraordinary craftsmanship and thoughtful design in every square foot.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-6 items-center mb-20">
            <Button variant="white" size="lg">
              Schedule a Consultation
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white/20 text-white hover:border-white hover:bg-white/5"
            >
              Explore Properties
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 md:flex items-center gap-x-12 gap-y-6 pt-12 border-t border-white/10"
          >
            <div className="flex flex-col">
              <span className="text-white text-2xl font-display mb-1">150+</span>
              <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Properties Sold</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white text-2xl font-display mb-1">$2.4B</span>
              <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Total Assets</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white text-2xl font-display mb-1">24</span>
              <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Global Awards</span>
            </div>
            <div className="hidden md:flex flex-col">
              <span className="text-white text-2xl font-display mb-1">08</span>
              <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Major Markets</span>
            </div>
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20"
      >
        <div className="w-px h-16 bg-gradient-to-b from-white/40 to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold vertical-text">Scroll</span>
      </motion.div>
    </section>
  );
}
