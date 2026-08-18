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
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export default function FeaturedPropertyCard({ 
  property, 
  isHovered, 
  onMouseEnter, 
  onMouseLeave 
}: FeaturedPropertyCardProps) {
  return (
    <motion.div 
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="relative flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[40vw] overflow-hidden"
    >
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
        <motion.img
          src={property.image}
          alt={property.title}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${isHovered ? 'scale-110' : 'scale-100'}`}
        />
        <div className={`absolute inset-0 transition-colors duration-700 ${isHovered ? 'bg-brand-navy/50' : 'bg-brand-navy/30'}`} />
        
        {/* Info Overlay (reveals on hover) */}
        <div className={`absolute inset-0 p-8 flex flex-col justify-end transition-transform duration-700 ${isHovered ? 'translate-y-0' : 'translate-y-4'}`}>
          <div className={`flex flex-wrap gap-4 mb-6 transition-opacity duration-700 delay-100 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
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
            <div className="space-y-2 max-w-[80%]">
              <p className={`text-white/60 text-[10px] font-bold uppercase tracking-[0.3em] transition-transform duration-700 delay-200 ${isHovered ? 'translate-y-0' : 'translate-y-4'}`}>
                {property.location}
              </p>
              <h3 className={`text-white text-2xl md:text-3xl font-display transition-transform duration-700 delay-300 ${isHovered ? 'translate-y-0' : 'translate-y-4'}`}>
                {property.title}
              </h3>
              <p className={`text-white/70 text-xs leading-relaxed font-light line-clamp-2 transition-opacity duration-700 delay-400 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                {property.description}
              </p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className={`text-[10px] text-white/40 uppercase tracking-widest font-bold transition-opacity duration-700 delay-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>View</span>
              <motion.div 
                animate={{ 
                  opacity: isHovered ? 1 : 0,
                  scale: isHovered ? 1 : 0.5
                }}
                transition={{ duration: 0.7, delay: isHovered ? 0.4 : 0 }}
                className="w-12 h-12 bg-white text-brand-navy rounded-full flex items-center justify-center"
              >
                <ArrowRight size={20} />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Static Info (Visible when not hovered) */}
      <div className={`mt-8 flex justify-between items-start transition-opacity duration-500 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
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
