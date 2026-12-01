import React from 'react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function BrandStory() {
  return (
    <section
      id="our-story"
      className="theme-transition py-14 sm:py-20 lg:py-24 border-b"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Storytelling Column */}
          <div className="lg:col-span-6 space-y-7">
            <SectionHeader
              label="01 / THE HOUSE OF ESTORELLA™"
              title="Where imagination meets intention."
            />

            <Reveal delay={200}>
              <div
                className="space-y-6 text-base font-light leading-[1.9] sm:text-[1.0625rem]"
                style={{ color: 'var(--text-secondary)' }}
              >
                <p>
                  ESTORELLA™ is an emerging fragrance and lifestyle house guided by a
                  singular conviction: that true luxury is felt in stillness,
                  proportion, and the quiet ritual of everyday presence.
                </p>
                <p>
                  Before a single flacon is released, we are dedicating this chapter
                  to architectural study — exploring sculptural bottle silhouettes,
                  weighted metallic closures, tactile glass treatments, and
                  considered packaging that honours the craft of perfumery from the
                  first touch to the lingering trail.
                </p>
                <p>
                  Every line, material finish, and sensory mood is being shaped with
                  patience so that each future creation arrives with clarity and
                  enduring character.
                </p>
              </div>
            </Reveal>

            {/* Signature Statement & Brand Seal */}
            <Reveal delay={280}>
              <div
                className="flex flex-wrap items-center justify-between gap-6 border-t pt-8"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.28em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    House Signature
                  </p>
                  <p
                    className="font-editorial mt-2 text-3xl italic font-light tracking-wide"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Stay Present.
                  </p>
                </div>

                {/* Tactile Ivory Crest Medallion */}
                <div
                  className="flex items-center gap-4 border px-4 py-2.5 bg-[#FAF7F2]"
                  style={{ borderColor: 'rgba(176, 141, 87, 0.35)' }}
                >
                  <img
                    src="/images/estorella-crest.png"
                    alt="ESTORELLA™ Lifestyle crest"
                    className="h-12 w-auto object-contain mix-blend-multiply"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Editorial Material Visual Column */}
          <div className="lg:col-span-6">
            <Reveal delay={140}>
              <figure className="relative">
                <div
                  className="overflow-hidden border"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="aspect-[4/4] lg:aspect-[1/1] max-h-[520px] overflow-hidden">
                    <img
                      src="/images/story-materials.jpg"
                      alt="Minimalist crystal perfume flacon beside honed travertine stone, brushed bronze cap, and raw silk linen"
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <span
                    className="text-[11px] uppercase tracking-[0.24em]"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    Material Research · Study I
                  </span>
                  <span
                    className="text-xs font-light"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Crystal Flacon · Honed Travertine · Brushed Bronze
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
