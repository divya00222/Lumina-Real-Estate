import React from 'react';
import Section from '../ui/Section';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import PropertyCard from '../ui/PropertyCard';

const properties = [
  {
    id: '1',
    title: 'The Azure Penthouse',
    category: 'Luxury Residences',
    location: 'London, Kensington',
    description: 'An architectural marvel featuring floor-to-ceiling glass and 360-degree views of the city skyline.',
    price: '$12,500,000',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200',
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Modernist Retreat',
    category: 'Villas',
    location: 'Malibu, California',
    description: 'A minimalist villa integrated seamlessly into the rugged coastal landscape.',
    price: '$8,200,000',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    title: 'Elysian Heights',
    category: 'Modern Apartments',
    location: 'New York, Upper East Side',
    description: 'Contemporary living with classical proportions in the heart of the city.',
    price: '$4,150,000',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '4',
    title: 'The Obsidian Tower',
    category: 'Commercial',
    location: 'Dubai, Business Bay',
    description: 'The future of commercial architecture, blending sustainability with bold aesthetics.',
    price: '$25,000,000',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '5',
    title: 'Veridian Estates',
    category: 'New Developments',
    location: 'Surrey, UK',
    description: 'A collection of eco-conscious family estates set within 50 acres of private woodland.',
    price: '$3,800,000',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800',
  },
];

export default function PropertyDiscovery() {
  return (
    <Section variant="white" id="properties">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <Reveal direction="right">
              <span className="inline-block text-xs uppercase tracking-[0.4em] text-brand-navy/40 mb-6 font-bold">
                Exceptional Living
              </span>
            </Reveal>
            <Reveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl lg:text-6xl mb-6">
                Curated for <span className="italic">Every Distinction</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="text-brand-navy/60 text-lg font-light leading-relaxed">
                Discover a strictly limited portfolio of architectural masterpieces, each selected for its unique contribution to modern living and design excellence.
              </p>
            </Reveal>
          </div>
          
          <Reveal delay={0.6}>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-brand-soft-gray text-brand-navy text-xs font-bold uppercase tracking-widest hover:bg-brand-accent transition-colors">
                All Categories
              </button>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {properties.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
