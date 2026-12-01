import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[86vh] lg:min-h-[92vh] w-full overflow-hidden bg-[#0B0B0C] text-[#F4EFE6] flex items-center"
    >
      {/* Full-Bleed Product Banner Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Seamless right-weighted bottle stage on desktop, full-bleed on mobile */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[64%] xl:w-[60%] h-full overflow-hidden">
          <img
            src="/images/hero-perfume.jpg"
            alt=""
            className="h-full w-full object-cover object-center scale-[1.02] opacity-80 lg:opacity-95"
          />
          {/* Left Feather Blend into Obsidian Canvas */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #0B0B0C 0%, rgba(11, 11, 12, 0.85) 18%, rgba(11, 11, 12, 0.25) 50%, rgba(11, 11, 12, 0.45) 100%)',
            }}
          />
        </div>

        {/* Mobile & Full-Banner Readability Scrim */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 11, 12, 0.72) 0%, rgba(11, 11, 12, 0.56) 45%, rgba(11, 11, 12, 0.88) 100%)',
          }}
        />

        {/* Desktop Atmospheric Vignette & Warm Champagne Aura */}
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 48%, rgba(201, 169, 110, 0.1) 0%, rgba(11, 11, 12, 0) 45%), linear-gradient(180deg, rgba(11, 11, 12, 0.55) 0%, rgba(11, 11, 12, 0) 24%, rgba(11, 11, 12, 0) 76%, #0B0B0C 100%)',
          }}
        />
      </div>

      {/* Text Overlaid Directly on the Banner */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-6 pt-24 pb-20 sm:px-10 sm:pt-28 sm:pb-24 lg:px-14">
        <div className="max-w-2xl space-y-6">
          <div className="flex items-center gap-4">
            <span className="h-[1px] w-10 bg-[#C9A96E]" />
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C9A96E]">
              The Art of Being Present
            </p>
          </div>

          <div className="space-y-5">
            <h1 className="font-editorial text-6xl font-light leading-[0.94] tracking-[-0.02em] text-[#F7F3EB] sm:text-7xl lg:text-[6.5rem]">
              Stay <br />
              <span className="italic font-light text-[#DFC38E]">Present.</span>
            </h1>

            <p className="font-editorial text-2xl font-light leading-snug text-[#EFE9DF] sm:text-3xl max-w-xl">
              A new world of luxury perfumes is taking shape.
            </p>
          </div>

          <p className="max-w-lg text-sm font-light leading-[1.85] text-[#D0C9BE] sm:text-base">
            Discover the design vision behind ESTORELLA™. An exploration of luxury
            perfumes, sculptural bottles and refined presentation, created for
            moments worth remembering.
          </p>

          {/* Dual CTA Controls */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => scrollTo('design-vision')}
              className="group inline-flex items-center gap-3 bg-[#C9A96E] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#0D0D0E] transition-all duration-300 hover:bg-[#DFC38E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EFE6]"
            >
              <span>Explore the vision</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('preferences')}
              className="inline-flex items-center gap-3 border border-[#F4EFE6]/30 bg-[#0B0B0C]/35 backdrop-blur-sm px-7 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F4EFE6] transition-all duration-300 hover:border-[#C9A96E] hover:text-[#DFC38E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
            >
              <span>Shape our future</span>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollTo('our-story')}
        aria-label="Scroll to Our Story"
        className="group absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5 text-[#C7C0B5] transition-colors duration-300 hover:text-[#DFC38E] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E]"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="relative h-8 w-[1px] bg-[#F4EFE6]/15 overflow-hidden">
          <span className="animate-scroll-line absolute inset-x-0 top-0 h-full bg-[#C9A96E]" />
        </span>
        <ArrowDown className="h-3 w-3 opacity-70" strokeWidth={1.5} />
      </button>
    </section>
  );
}
