import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PERFUME_CONCEPTS } from '../data/concepts';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

function ConceptCard({ concept, index, onSelect }) {
  return (
    <Reveal
      delay={(index % 2) * 110}
      className={`${concept.gridSpan} group flex flex-col`}
    >
      <button
        type="button"
        onClick={() => onSelect(concept)}
        className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
        aria-label={`View concept board for ${concept.name} — ${concept.subtitle}`}
      >
        {/* Image Stage */}
        <div
          className={`relative w-full overflow-hidden border ${concept.aspectClass}`}
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-secondary)',
          }}
        >
          <img
            src={concept.image}
            alt={`${concept.name} — ${concept.subtitle} luxury perfume bottle design study`}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          />

          {/* Subtle Hover Scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D0D0E]/80 via-[#0D0D0E]/20 to-transparent opacity-35 transition-opacity duration-700 group-hover:opacity-85"
          />

          {/* Top Study Tag */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="inline-block border border-[#F4EFE6]/25 bg-[#0D0D0E]/65 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#F4EFE6] backdrop-blur-sm">
              DESIGN STUDY · NOT FOR SALE
            </span>
            <span className="text-[11px] font-light tracking-[0.22em] text-[#DFC38E]">
              {concept.number}
            </span>
          </div>

          {/* Hover Reveal Caption Inside Frame */}
          <div className="absolute inset-x-5 bottom-5 translate-y-3 opacity-0 transition-all duration-700 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            <p className="text-xs font-light leading-relaxed text-[#E6DFD3] line-clamp-2">
              {concept.summary}
            </p>
          </div>
        </div>

        {/* Editorial Metadata Footer */}
        <div
          className="mt-5 flex items-end justify-between gap-4 border-b pb-5 transition-colors duration-300"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div>
            <h3
              className="font-editorial text-2xl font-normal tracking-wide sm:text-3xl transition-colors duration-300 group-hover:text-[#C9A96E]"
              style={{ color: 'var(--text-primary)' }}
            >
              {concept.name}
            </h3>
            <p
              className="mt-1 text-sm font-light"
              style={{ color: 'var(--text-secondary)' }}
            >
              {concept.subtitle}
            </p>
          </div>

          <span
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] whitespace-nowrap transition-colors duration-300 group-hover:text-[#C9A96E]"
            style={{ color: 'var(--text-primary)' }}
          >
            <span>View concept board</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-500 ease-out group-hover:translate-x-1.5"
              strokeWidth={1.5}
            />
          </span>
        </div>
      </button>
    </Reveal>
  );
}

export default function PerfumeCollection({ onSelectConcept }) {
  return (
    <section
      id="design-vision"
      className="theme-transition py-14 sm:py-20 lg:py-24 border-b"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            label="02 / THE ART OF PERFUME DESIGN"
            title="Imagined with purpose. Designed to inspire."
            subtitle="Eight distinctive design concepts. One evolving creative vision."
          />

          <Reveal delay={200}>
            <div
              className="max-w-sm border-l pl-5 py-1"
              style={{ borderColor: 'var(--accent-gold)' }}
            >
              <p
                className="text-[11px] uppercase tracking-[0.22em]"
                style={{ color: 'var(--accent-gold)' }}
              >
                Exploratory Archive
              </p>
              <p
                className="mt-1.5 text-xs font-light leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                Each bottle presented below is an architectural design study — not a
                final commercial release. Select any study to open its full concept
                board.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Varying-Proportion Editorial Grid */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-12">
          {PERFUME_CONCEPTS.map((concept, index) => (
            <ConceptCard
              key={concept.id}
              concept={concept}
              index={index}
              onSelect={onSelectConcept}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
