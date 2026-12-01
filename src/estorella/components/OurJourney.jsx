import React from 'react';
import { JOURNEY_STAGES } from '../data/concepts';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function OurJourney() {
  return (
    <section
      id="our-journey"
      className="theme-transition py-14 sm:py-20 lg:py-24 border-b"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            label="04 / OUR JOURNEY"
            title="Beautiful things take intention."
            subtitle="We are building ESTORELLA™ deliberately — refining every vessel, supplier partnership, and sensory touchpoint prior to launch."
          />

          <Reveal delay={180}>
            <p
              className="text-[11px] uppercase tracking-[0.26em]"
              style={{ color: 'var(--text-muted)' }}
            >
              Four Disciplined Chapters
            </p>
          </Reveal>
        </div>

        {/* Desktop Horizontal Editorial Timeline & Mobile Vertical Timeline */}
        <div className="relative mt-10 lg:mt-12">
          {/* Desktop Connecting Hairline */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[23px] left-0 right-0 h-[1px]"
            style={{ backgroundColor: 'var(--border-hairline)' }}
          />

          {/* Mobile Vertical Connecting Hairline */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-2 bottom-2 left-[15px] w-[1px]"
            style={{ backgroundColor: 'var(--border-hairline)' }}
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-7">
            {JOURNEY_STAGES.map((item, idx) => {
              const isActive = item.stage === '02';
              return (
                <Reveal
                  key={item.stage}
                  delay={idx * 110}
                  className="relative pl-12 lg:pl-0 flex flex-col"
                >
                  {/* Node Marker */}
                  <div className="absolute left-0 top-1 lg:relative lg:top-0 lg:mb-6 flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 lg:h-12 lg:w-12 items-center justify-center rounded-full border text-xs font-medium tracking-[0.14em] transition-colors duration-500 ${
                        isActive ? 'ring-4 ring-[#C9A96E]/15' : ''
                      }`}
                      style={{
                        backgroundColor: isActive
                          ? 'var(--accent-gold)'
                          : 'var(--bg-primary)',
                        borderColor: isActive
                          ? 'var(--accent-gold)'
                          : 'var(--border-strong)',
                        color: isActive ? '#0D0D0E' : 'var(--text-primary)',
                      }}
                    >
                      {item.stage}
                    </span>
                    <span
                      className="hidden lg:inline-block text-[10px] uppercase tracking-[0.24em] px-2.5 py-1 border"
                      style={{
                        borderColor: isActive
                          ? 'var(--accent-gold)'
                          : 'var(--border-hairline)',
                        color: isActive
                          ? 'var(--accent-gold)'
                          : 'var(--text-muted)',
                        backgroundColor: 'var(--bg-secondary)',
                      }}
                    >
                      {item.status}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div
                    className="flex-1 border p-6 transition-colors duration-500 hover:border-[#C9A96E]/60"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: isActive
                        ? 'rgba(201, 169, 110, 0.45)'
                        : 'var(--border-hairline)',
                    }}
                  >
                    <div className="flex items-center justify-between lg:hidden mb-3">
                      <span
                        className="text-[10px] uppercase tracking-[0.24em]"
                        style={{
                          color: isActive
                            ? 'var(--accent-gold)'
                            : 'var(--text-muted)',
                        }}
                      >
                        Stage {item.stage} · {item.status}
                      </span>
                    </div>

                    <h3
                      className="font-editorial text-2xl font-normal tracking-wide"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-3 text-sm font-light leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
