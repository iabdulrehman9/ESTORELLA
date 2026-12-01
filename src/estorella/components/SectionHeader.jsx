import React from 'react';
import Reveal from './Reveal';

export default function SectionHeader({
  label,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <div
      className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      <Reveal delay={0}>
        <p
          className="text-[11px] font-medium uppercase tracking-[0.28em]"
          style={{ color: 'var(--accent-gold)' }}
        >
          {label}
        </p>
      </Reveal>
      <Reveal delay={90}>
        <h2
          className="font-editorial mt-4 text-4xl font-light leading-[1.08] tracking-[-0.01em] sm:text-5xl lg:text-[3.5rem]"
          style={{ color: 'var(--text-primary)' }}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={170}>
          <p
            className={`mt-5 text-base font-light leading-relaxed sm:text-lg ${
              isCenter ? 'mx-auto max-w-2xl' : 'max-w-xl'
            }`}
            style={{ color: 'var(--text-secondary)' }}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
