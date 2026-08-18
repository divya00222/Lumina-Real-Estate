import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface Property {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  price: string;
  image: string;
  isFeatured?: boolean;
}

interface PropertyCardProps {
  property: Property;
  index: number;
  key?: React.Key;
}

export default function PropertyCard({ property, index }: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1, 
        ease: [0.22, 1, 0.36, 1] 
      }}
      className={`group relative overflow-hidden bg-white ${
        property.isFeatured ? 'md:col-span-2 md:row-span-2' : ''
      }`}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <motion.img
          src={property.image}
          alt={property.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-brand-navy/40 transition-colors duration-500" />
        
        {/* Category Badge */}
        <div className="absolute top-6 left-6 z-10">
          <span className="px-3 py-1 bg-white text-brand-navy text-[10px] font-bold uppercase tracking-widest">
            {property.category}
          </span>
        </div>

        {/* Hover Label */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
           <span className="px-6 py-2 border border-white text-white text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
             Explore Property
           </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 border border-t-0 border-brand-accent/30 group-hover:border-brand-accent transition-colors duration-500">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/40 mb-2">
              {property.location}
            </p>
            <h3 className={`font-display ${property.isFeatured ? 'text-3xl' : 'text-2xl'} leading-tight group-hover:italic transition-all`}>
              {property.title}
            </h3>
          </div>
          <motion.div 
            className="w-10 h-10 rounded-full border border-brand-accent flex items-center justify-center group-hover:bg-brand-navy group-hover:text-white transition-all duration-500"
          >
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </motion.div>
        </div>
        
        <p className="text-brand-navy/60 text-sm leading-relaxed mb-6 line-clamp-2 font-light">
          {property.description}
        </p>
        
        <div className="flex items-center justify-between pt-6 border-t border-brand-accent/30">
          <span className="text-xs text-brand-navy/40 uppercase tracking-widest font-bold">Starting From</span>
          <span className="text-lg font-display text-brand-navy">{property.price}</span>
        </div>
      </div>
    </motion.div>
  );
}
