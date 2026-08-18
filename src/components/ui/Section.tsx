import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: 'white' | 'gray' | 'navy';
}

export default function Section({ 
  children, 
  className = '', 
  id, 
  variant = 'white' 
}: SectionProps) {
  const bgColors = {
    white: 'bg-brand-white',
    gray: 'bg-brand-soft-gray',
    navy: 'bg-brand-navy text-white',
  };

  return (
    <section 
      id={id}
      className={`py-20 md:py-32 lg:py-40 overflow-hidden ${bgColors[variant]} ${className}`}
    >
      {children}
    </section>
  );
}
