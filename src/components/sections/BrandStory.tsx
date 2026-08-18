import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Container from '../ui/Container';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import Counter from '../ui/Counter';
import { Compass, MapPin, Layers, TrendingUp } from 'lucide-react';

const stats = [
  { label: 'Years of Excellence', value: 25, suffix: '+' },
  { label: 'Completed Projects', value: 120, suffix: '+' },
  { label: 'Global Cities', value: 18, suffix: '' },
  { label: 'Client Satisfaction', value: 98, suffix: '%' },
];

const features = [
  { 
    title: 'Thoughtful Architecture', 
    description: 'Every line and curve is meticulously considered to enhance the human experience.',
    icon: Compass 
  },
  { 
    title: 'Prime Locations', 
    description: 'We secure the most sought-after coordinates in the world’s most dynamic cities.',
    icon: MapPin 
  },
  { 
    title: 'Exceptional Materials', 
    description: 'Sourcing the finest stone, timber, and steel to ensure longevity and beauty.',
    icon: Layers 
  },
  { 
    title: 'Enduring Value', 
    description: 'Our properties are built to be timeless assets that grow in worth over generations.',
    icon: TrendingUp 
  },
];

export default function BrandStory() {
  const containerRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <Section variant="white" id="about" className="pb-0 md:pb-0 lg:pb-0">
      <Container>
        <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          {/* Left: Image with Parallax */}
          <div className="relative aspect-[4/5] overflow-hidden group">
            <motion.div style={{ y: imageY }} className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80&w=1200" 
                alt="Architectural Detail" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-110"
              />
            </motion.div>
            <div className="absolute inset-0 bg-brand-navy/10 group-hover:bg-transparent transition-colors duration-700" />
          </div>

          {/* Right: Content */}
          <div className="space-y-10">
            <div>
              <Reveal direction="right">
                <span className="inline-block text-xs uppercase tracking-[0.4em] text-brand-navy/40 mb-6 font-bold">
                  Our Philosophy
                </span>
              </Reveal>
              <Reveal delay={0.2}>
                <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8">
                  Architecture as a <br />
                  <span className="italic">Fine Art</span>.
                </h2>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="text-brand-navy/60 text-lg font-light leading-relaxed mb-10">
                  Since our inception, Lumina has been dedicated to the pursuit of architectural perfection. We don’t just build residences; we create landmarks that inspire and endure.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {features.map((feature, i) => (
                <Reveal key={feature.title} delay={0.4 + i * 0.1}>
                  <div className="space-y-4">
                    <div className="w-10 h-10 border border-brand-accent flex items-center justify-center text-brand-navy">
                      <feature.icon size={18} strokeWidth={1.5} />
                    </div>
                    <h4 className="text-xl font-display">{feature.title}</h4>
                    <p className="text-brand-navy/50 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.8}>
              <Button variant="primary" className="mt-4">
                Our Story
              </Button>
            </Reveal>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 py-20 border-t border-brand-accent/30">
          {stats.map((stat, i) => (
            <div key={stat.label} className="text-center lg:text-left space-y-2">
              <div className="text-5xl md:text-6xl font-display text-brand-navy">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-navy/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
