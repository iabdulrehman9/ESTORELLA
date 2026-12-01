import React from 'react';
import { useReveal } from '../hooks/useReveal';

export default function Reveal({
  children,
  delay = 0,
  className = '',
}) {
  const { ref, isVisible } = useReveal();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-base ${isVisible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
