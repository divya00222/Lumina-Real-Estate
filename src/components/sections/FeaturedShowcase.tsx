import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import FeaturedPropertyCard, { FeaturedProperty } from '../ui/FeaturedPropertyCard';

const featuredProperties: FeaturedProperty[] = [
  {
    id: 'f1',
    title: 'The Obsidian Pavilion',
    location: 'Reykjavik, Iceland',
    type: 'Luxury Villa',
    beds: 5,
    baths: 6,
    area: '6,200 sq.ft',
    price: '$8,400,000',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
    description: 'A masterpiece of dark concrete and basalt, integrated into the volcanic landscape.'
  },
  {
    id: 'f2',
    title: 'Soleil Sanctuary',
    location: 'St. Barts, French West Indies',
    type: 'Beachfront Estate',
    beds: 8,
    baths: 9,
    area: '12,500 sq.ft',
    price: '$24,000,000',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    description: 'Open-air architecture that captures the Caribbean breeze and golden hour glow.'
  },
  {
    id: 'f3',
    title: 'Metricon Heights',
    location: 'Melbourne, Australia',
    type: 'Architectural Penthouse',
    beds: 4,
    baths: 4,
    area: '4,800 sq.ft',
    price: '$11,200,000',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200',
    description: 'A structural feat of cantilevered glass and steel overlooking the Yarra River.'
  },
  {
    id: 'f4',
    title: 'The Kyoto Courtyard',
    location: 'Kyoto, Japan',
    type: 'Modern Zen Residence',
    beds: 3,
    baths: 3,
    area: '3,500 sq.ft',
    price: '$5,900,000',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200',
    description: 'Minimalist wood and stone construction surrounding a century-old private garden.'
  },
  {
    id: 'f5',
    title: 'Alpine Monolith',
    location: 'Zermatt, Switzerland',
    type: 'Ski-in Chalet',
    beds: 6,
    baths: 7,
    area: '7,800 sq.ft',
    price: '$15,500,000',
    image: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&q=80&w=1200',
    description: 'High-altitude luxury featuring local timber and panoramic Matterhorn views.'
  }
];

export default function FeaturedShowcase() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  useEffect(() => {
    // Initial check
    handleScroll();
    
    const autoSlide = setInterval(() => {
      if (carouselRef.current && !hoveredCardId) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scroll('right');
        }
      }
    }, 6000);

    return () => clearInterval(autoSlide);
  }, [hoveredCardId]);

  const handleScroll = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
      setScrollProgress(progress);
      
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.clientWidth * 0.8;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="featured" className="py-20 md:py-40 bg-brand-white overflow-hidden">
      <Container className="mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="max-w-2xl">
            <Reveal direction="right">
              <span className="inline-block text-xs uppercase tracking-[0.4em] text-brand-navy/40 mb-6 font-bold">
                Curated Collection
              </span>
            </Reveal>
            <Reveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl lg:text-7xl mb-6">
                Exceptional Spaces. <br />
                <span className="italic">Extraordinary Places.</span>
              </h2>
            </Reveal>
          </div>
        </div>
      </Container>

      {/* Carousel Container */}
      <div className="relative">
        <div 
          ref={carouselRef}
          onScroll={handleScroll}
          className="flex gap-10 px-6 md:px-12 lg:px-16 overflow-x-auto hide-scrollbar cursor-grab active:cursor-grabbing snap-x snap-mandatory scroll-px-6 md:scroll-px-12 lg:scroll-px-16"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {featuredProperties.map((property) => (
            <div key={property.id} className="snap-start first:ml-0">
              <FeaturedPropertyCard 
                property={property} 
                isHovered={hoveredCardId === property.id}
                onMouseEnter={() => setHoveredCardId(property.id)}
                onMouseLeave={() => setHoveredCardId(null)}
              />
            </div>
          ))}
          {/* Subtle spacer for trailing edge */}
          <div className="flex-shrink-0 w-6 md:w-12 lg:w-16" />
        </div>

        {/* Floating Navigation Buttons - Conditional Visibility */}
        {canScrollLeft && (
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 lg:left-10 z-20"
          >
            <div 
              onClick={() => scroll('left')}
              className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-brand-navy/10 bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-brand-navy hover:text-white transition-all duration-500 cursor-pointer shadow-sm"
            >
              <ArrowLeft size={24} />
            </div>
          </motion.div>
        )}
        
        {canScrollRight && (
          <motion.div 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 lg:right-10 z-20"
          >
            <div 
              onClick={() => scroll('right')}
              className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-brand-navy/10 bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-brand-navy hover:text-white transition-all duration-500 cursor-pointer shadow-sm"
            >
              <ArrowRight size={24} />
            </div>
          </motion.div>
        )}
      </div>

      {/* Progress Indicator */}
      <Container className="mt-20">
        <div className="flex items-center gap-10">
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/40">01</span>
          <div className="flex-grow h-px bg-brand-navy/10 relative">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-brand-navy"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/40">
            {featuredProperties.length.toString().padStart(2, '0')}
          </span>
        </div>
      </Container>
    </section>
  );
}
