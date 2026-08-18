import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Maximize2, BedDouble, Bath } from 'lucide-react';

export interface FeaturedProperty {
  id: string;
  title: string;
  location: string;
  type: string;
  beds: number;
  baths: number;
  area: string;
  price: string;
  image: string;
  description: string;
}

interface FeaturedPropertyCardProps {
  property: FeaturedProperty;
}

export default function FeaturedPropertyCard({ property }: FeaturedPropertyCardProps) {
  return (
    <motion.div 
      className="relative flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[40vw] group overflow-hidden"
    >
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <motion.img
          src={property.image}
          alt={property.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-brand-navy/30 group-hover:bg-brand-navy/50 transition-colors duration-700" />
        
        {/* Info Overlay (reveals on hover) */}
        <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
          <div className="flex flex-wrap gap-4 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
            <div className="flex items-center gap-2 text-white/80 text-xs font-bold uppercase tracking-widest bg-white/10 backdrop-blur-md px-3 py-1.5">
              <BedDouble size={14} />
              <span>{property.beds} Beds</span>
            </div>
            <div className="flex items-center gap-2 text-white/80 text-xs font-bold uppercase tracking-widest bg-white/10 backdrop-blur-md px-3 py-1.5">
              <Bath size={14} />
              <span>{property.baths} Baths</span>
            </div>
            <div className="flex items-center gap-2 text-white/80 text-xs font-bold uppercase tracking-widest bg-white/10 backdrop-blur-md px-3 py-1.5">
              <Maximize2 size={14} />
              <span>{property.area}</span>
            </div>
          </div>
          
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <p className="text-white/60 text-[10px] font-bold uppercase tracking-[0.3em] mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-200">
                {property.location}
              </p>
              <h3 className="text-white text-3xl md:text-4xl font-display translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-300">
                {property.title}
              </h3>
            </div>
            <motion.div 
              className="w-12 h-12 bg-white text-brand-navy rounded-full flex items-center justify-center opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-700 delay-400"
            >
              <ArrowRight size={20} />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Static Info (Visible when not hovered) */}
      <div className="mt-8 flex justify-between items-start transition-opacity duration-500 group-hover:opacity-0">
        <div>
          <p className="text-brand-navy/40 text-[10px] font-bold uppercase tracking-widest mb-2">{property.type}</p>
          <h4 className="text-2xl font-display">{property.title}</h4>
        </div>
        <div className="text-right">
          <p className="text-brand-navy/40 text-[10px] font-bold uppercase tracking-widest mb-1">Inquiry Price</p>
          <p className="text-xl font-display">{property.price}</p>
        </div>
      </div>
    </motion.div>
  );
}
