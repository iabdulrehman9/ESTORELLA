import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, X } from 'lucide-react';
import { PERFUME_CONCEPTS } from '../data/concepts';

export default function ConceptModal({ concept, onClose, onSelectConcept, onShareFeedback }) {
  useEffect(() => {
    if (!concept) return undefined;

    const currentIndex = PERFUME_CONCEPTS.findIndex((c) => c.id === concept.id);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const next = PERFUME_CONCEPTS[(currentIndex + 1) % PERFUME_CONCEPTS.length];
        onSelectConcept(next);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          PERFUME_CONCEPTS[
            (currentIndex - 1 + PERFUME_CONCEPTS.length) % PERFUME_CONCEPTS.length
          ];
        onSelectConcept(prev);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [concept, onClose, onSelectConcept]);

  if (!concept) return null;

  const currentIndex = PERFUME_CONCEPTS.findIndex((c) => c.id === concept.id);
  const prevConcept =
    PERFUME_CONCEPTS[
      (currentIndex - 1 + PERFUME_CONCEPTS.length) % PERFUME_CONCEPTS.length
    ];
  const nextConcept =
    PERFUME_CONCEPTS[(currentIndex + 1) % PERFUME_CONCEPTS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="concept-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-0 sm:p-6 lg:p-10"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="animate-modal-backdrop fixed inset-0 bg-[#070708]/85 backdrop-blur-md"
      />

      {/* Full-Screen / Editorial Concept Board Panel */}
      <div
        className="animate-modal-panel relative z-10 flex h-full w-full max-w-[1280px] flex-col overflow-hidden border sm:max-h-[92vh]"
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderColor: 'var(--border-strong)',
          color: 'var(--text-primary)',
        }}
      >
        {/* Top Modal Bar */}
        <div
          className="flex items-center justify-between border-b px-6 py-4 sm:px-8"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-center gap-4">
            <span
              className="text-[11px] font-medium uppercase tracking-[0.26em]"
              style={{ color: 'var(--accent-gold)' }}
            >
              Concept Board {concept.number} / 08
            </span>
            <span
              className="hidden sm:inline-block border px-2.5 py-1 text-[10px] uppercase tracking-[0.2em]"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-muted)',
              }}
            >
              DESIGN STUDY · NOT FOR SALE
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close concept board"
            className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-300 hover:border-[#C9A96E] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E]"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Large Concept Photography */}
            <div
              className="lg:col-span-6 relative min-h-[380px] sm:min-h-[480px] lg:min-h-[600px]"
              style={{ backgroundColor: 'var(--bg-secondary)' }}
            >
              <img
                src={concept.image}
                alt={`${concept.name} — ${concept.subtitle} concept board`}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute bottom-4 left-4 sm:hidden">
                <span className="inline-block border border-[#F4EFE6]/25 bg-[#0D0D0E]/75 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6]">
                  DESIGN STUDY · NOT FOR SALE
                </span>
              </div>
            </div>

            {/* Concept Details & Material Spec */}
            <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 lg:p-12 space-y-8">
              <div className="space-y-8">
                <div>
                  <p
                    className="text-[11px] uppercase tracking-[0.26em]"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    {concept.subtitle}
                  </p>
                  <h3
                    id="concept-modal-title"
                    className="font-editorial mt-2 text-4xl font-light sm:text-5xl"
                  >
                    {concept.name}
                  </h3>
                  <p
                    className="mt-4 text-sm font-light leading-[1.85] sm:text-base"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {concept.inspiration}
                  </p>
                </div>

                {/* Bottle Architecture & Materials */}
                <div
                  className="border-t pt-6"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <p
                    className="text-[10px] font-medium uppercase tracking-[0.26em]"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    Bottle Architecture &amp; Materials
                  </p>
                  <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <dt
                        className="text-[10px] uppercase tracking-[0.2em]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Flacon Glass
                      </dt>
                      <dd className="mt-1 text-sm font-light">
                        {concept.architecture.flacon}
                      </dd>
                    </div>
                    <div>
                      <dt
                        className="text-[10px] uppercase tracking-[0.2em]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Closure
                      </dt>
                      <dd className="mt-1 text-sm font-light">
                        {concept.architecture.closure}
                      </dd>
                    </div>
                    <div>
                      <dt
                        className="text-[10px] uppercase tracking-[0.2em]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Surface Treatment
                      </dt>
                      <dd className="mt-1 text-sm font-light">
                        {concept.architecture.finish}
                      </dd>
                    </div>
                    <div>
                      <dt
                        className="text-[10px] uppercase tracking-[0.2em]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Format Study
                      </dt>
                      <dd className="mt-1 text-sm font-light">
                        {concept.architecture.volumeStudy}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Exploratory Olfactory Direction */}
                <div
                  className="border-t pt-6"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex items-center justify-between">
                    <p
                      className="text-[10px] font-medium uppercase tracking-[0.26em]"
                      style={{ color: 'var(--accent-gold)' }}
                    >
                      Exploratory Scent Direction
                    </p>
                    <span
                      className="text-xs font-light italic font-editorial"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {concept.olfactoryMood.family}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5 text-sm font-light">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span style={{ color: 'var(--text-muted)' }}>Top Impressions</span>
                      <span>{concept.olfactoryMood.top}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span style={{ color: 'var(--text-muted)' }}>Heart Character</span>
                      <span>{concept.olfactoryMood.heart}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span style={{ color: 'var(--text-muted)' }}>Base Resonance</span>
                      <span>{concept.olfactoryMood.base}</span>
                    </div>
                  </div>
                </div>

                {/* Tonal Material Palette */}
                <div
                  className="border-t pt-6 flex flex-wrap items-center justify-between gap-4"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div>
                    <p
                      className="text-[10px] uppercase tracking-[0.24em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Material Palette
                    </p>
                    <div className="mt-2.5 flex items-center gap-2.5">
                      {concept.palette.map((hex) => (
                        <span
                          key={hex}
                          title={hex}
                          className="h-6 w-6 rounded-full border"
                          style={{
                            backgroundColor: hex,
                            borderColor: 'var(--border-strong)',
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onShareFeedback(concept)}
                    className="inline-flex items-center gap-2.5 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] transition-opacity duration-300 hover:opacity-90 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E]"
                    style={{
                      backgroundColor: 'var(--accent-gold)',
                      color: '#0D0D0E',
                    }}
                  >
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Share thoughts on {concept.name}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Prev/Next Navigation */}
        <div
          className="flex items-center justify-between border-t px-6 py-4 sm:px-8"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-secondary)',
          }}
        >
          <button
            type="button"
            onClick={() => onSelectConcept(prevConcept)}
            className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] transition-colors duration-300 hover:text-[#C9A96E] focus:outline-none"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
              strokeWidth={1.5}
            />
            <span>{prevConcept.name}</span>
          </button>

          <span
            className="hidden sm:inline text-[10px] uppercase tracking-[0.24em]"
            style={{ color: 'var(--text-muted)' }}
          >
            Exploratory Design Study
          </span>

          <button
            type="button"
            onClick={() => onSelectConcept(nextConcept)}
            className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] transition-colors duration-300 hover:text-[#C9A96E] focus:outline-none"
          >
            <span>{nextConcept.name}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
