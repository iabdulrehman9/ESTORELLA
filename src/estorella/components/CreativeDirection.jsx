import React from 'react';
import { CREATIVE_PILLARS } from '../data/concepts';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function CreativeDirection() {
  return (
    <section
      id="creative-direction"
      className="theme-transition py-14 sm:py-20 lg:py-24 border-b"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Header + Editorial Visual */}
          <div className="lg:col-span-5 space-y-7">
            <SectionHeader
              label="03 / OUR CREATIVE DIRECTION"
              title="Luxury is in the details."
              subtitle="Every surface, proportion, and closing click is considered as one continuous sensory language."
            />

            <Reveal delay={160}>
              <div
                className="overflow-hidden border"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/creative-craft.jpg"
                    alt="Macro detail of cotton-paper coffret, brushed champagne-bronze closure, and fluted crystal glass"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-[1.04]"
                  />
                </div>
                <div
                  className="flex items-center justify-between border-t px-5 py-3.5 text-[11px]"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-secondary)',
                  }}
                >
                  <span
                    className="uppercase tracking-[0.22em]"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    Tactile Architecture
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    Cotton Board · Bronze · Crystal
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Three Editorial Content Blocks */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div
              className="divide-y border-t border-b"
              style={{
                borderColor: 'var(--border-hairline)',
                '--tw-divide-opacity': 1,
              }}
            >
              {CREATIVE_PILLARS.map((pillar, idx) => (
                <Reveal
                  key={pillar.number}
                  delay={idx * 100}
                  className="group py-7 sm:py-8"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-start">
                    <div className="sm:col-span-3 flex items-baseline gap-3">
                      <span
                        className="font-editorial text-5xl font-light leading-none transition-colors duration-500 group-hover:text-[#C9A96E] sm:text-6xl"
                        style={{ color: 'var(--accent-gold)' }}
                      >
                        {pillar.number}
                      </span>
                      <span
                        className="h-[1px] w-6 hidden sm:inline-block"
                        style={{ backgroundColor: 'var(--border-strong)' }}
                      />
                    </div>

                    <div className="sm:col-span-9 space-y-3">
                      <h3
                        className="font-editorial text-2xl font-normal tracking-wide sm:text-3xl"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {pillar.title}
                      </h3>
                      <p
                        className="text-base font-light leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {pillar.description}
                      </p>
                      <p
                        className="text-sm font-light leading-relaxed"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
