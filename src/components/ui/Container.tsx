import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export default function Container({ children, className = '', id }: ContainerProps) {
  return (
    <div 
      id={id}
      className={`max-width-container ${className}`}
    >
      {children}
    </div>
  );
}
