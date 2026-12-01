import React, { useState } from 'react';
import { Globe2 } from 'lucide-react';
import { MARKET_REACH } from '../data/concepts';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function GlobalVision() {
  const [activeMarket, setActiveMarket] = useState('pakistan');

  return (
    <section
      id="our-reach"
      className="theme-transition py-14 sm:py-20 lg:py-24 border-b"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative & Market Expansion Cards */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeader
              label="05 / OUR MARKET VISION"
              title="Born with ambition. Designed to travel."
            />

            <Reveal delay={140}>
              <div
                className="inline-flex items-center gap-3 border-l-2 pl-4 py-1"
                style={{ borderColor: 'var(--accent-gold)' }}
              >
                <p
                  className="font-editorial text-2xl italic font-light"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Pakistan first. Global vision.
                </p>
              </div>
            </Reveal>

            <div className="space-y-4">
              {MARKET_REACH.map((item, idx) => {
                const isSelected = activeMarket === item.id;
                return (
                  <Reveal key={item.id} delay={160 + idx * 80}>
                    <button
                      type="button"
                      onClick={() => setActiveMarket(item.id)}
                      onMouseEnter={() => setActiveMarket(item.id)}
                      className="w-full text-left border p-5 sm:p-6 transition-all duration-400 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E]"
                      style={{
                        backgroundColor: isSelected
                          ? 'var(--surface-tint)'
                          : 'transparent',
                        borderColor: isSelected
                          ? 'var(--accent-gold)'
                          : 'var(--border-hairline)',
                      }}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span
                          className="text-[10px] font-medium uppercase tracking-[0.26em]"
                          style={{ color: 'var(--accent-gold)' }}
                        >
                          {item.phase} · {item.role}
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full transition-transform duration-300 ${
                            isSelected ? 'scale-125' : 'opacity-40'
                          }`}
                          style={{ backgroundColor: 'var(--accent-gold)' }}
                        />
                      </div>

                      <h3
                        className="font-editorial mt-2 text-2xl font-normal"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {item.region}
                      </h3>
                      <p
                        className="mt-1.5 text-sm font-light leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item.summary}
                      </p>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right Architectural Meridian & Trajectory Visual */}
          <div className="lg:col-span-7">
            <Reveal delay={180}>
              <div
                className="relative overflow-hidden border p-6 sm:p-10 lg:p-12"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2.5">
                    <Globe2
                      className="h-4 w-4"
                      style={{ color: 'var(--accent-gold)' }}
                      strokeWidth={1.5}
                    />
                    <span
                      className="text-[10px] uppercase tracking-[0.26em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Geographic Trajectory
                    </span>
                  </div>
                  <span
                    className="text-[10px] uppercase tracking-[0.22em]"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    PK → GCC → Global
                  </span>
                </div>

                {/* Bespoke Architectural Cartographic Grid */}
                <div className="relative aspect-[16/10] w-full">
                  <svg
                    viewBox="0 0 800 500"
                    className="h-full w-full"
                    role="img"
                    aria-label="Architectural map illustrating planned market expansion from Pakistan to GCC, Europe, and North America"
                  >
                    <defs>
                      <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#C9A96E" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    {/* Architectural Meridian & Parallel Hairlines */}
                    {[100, 200, 300, 400].map((y) => (
                      <line
                        key={`lat-${y}`}
                        x1="20"
                        y1={y}
                        x2="780"
                        y2={y}
                        stroke="currentColor"
                        strokeOpacity="0.07"
                        strokeWidth="1"
                      />
                    ))}
                    {[160, 320, 480, 640].map((x) => (
                      <line
                        key={`lon-${x}`}
                        x1={x}
                        y1="20"
                        x2={x}
                        y2="480"
                        stroke="currentColor"
                        strokeOpacity="0.07"
                        strokeWidth="1"
                      />
                    ))}

                    {/* Subtle Celestial Rings */}
                    <circle
                      cx="470"
                      cy="245"
                      r="175"
                      fill="none"
                      stroke="#C9A96E"
                      strokeOpacity="0.14"
                      strokeDasharray="3 6"
                    />
                    <circle
                      cx="470"
                      cy="245"
                      r="270"
                      fill="none"
                      stroke="#C9A96E"
                      strokeOpacity="0.1"
                    />

                    {/* Minimalist Continental Silhouettes (Abstract Architectural Polygons) */}
                    {/* North America */}
                    <path
                      d="M78,125 L182,102 L228,136 L205,198 L168,236 L132,226 L98,176 Z"
                      fill="currentColor"
                      fillOpacity="0.06"
                      stroke="currentColor"
                      strokeOpacity="0.16"
                      strokeWidth="1"
                    />
                    {/* South America */}
                    <path
                      d="M192,265 L238,282 L258,342 L226,422 L198,412 L185,326 Z"
                      fill="currentColor"
                      fillOpacity="0.05"
                      stroke="currentColor"
                      strokeOpacity="0.14"
                      strokeWidth="1"
                    />
                    {/* Europe */}
                    <path
                      d="M342,105 L446,96 L468,148 L416,176 L352,168 L334,142 Z"
                      fill="currentColor"
                      fillOpacity="0.07"
                      stroke="currentColor"
                      strokeOpacity="0.18"
                      strokeWidth="1"
                    />
                    {/* Africa */}
                    <path
                      d="M348,195 L438,198 L478,258 L442,368 L392,374 L352,292 Z"
                      fill="currentColor"
                      fillOpacity="0.05"
                      stroke="currentColor"
                      strokeOpacity="0.14"
                      strokeWidth="1"
                    />
                    {/* Middle East / GCC + South Asia / Pakistan + Eurasia */}
                    <path
                      d="M448,168 L512,186 L516,238 L466,246 L444,210 Z"
                      fill="currentColor"
                      fillOpacity="0.08"
                      stroke="#C9A96E"
                      strokeOpacity={activeMarket === 'gcc' ? '0.55' : '0.22'}
                      strokeWidth="1.2"
                    />
                    <path
                      d="M466,110 L674,104 L718,188 L646,246 L562,256 L518,224 L504,172 Z"
                      fill="currentColor"
                      fillOpacity="0.07"
                      stroke="#C9A96E"
                      strokeOpacity={activeMarket === 'pakistan' ? '0.55' : '0.2'}
                      strokeWidth="1.2"
                    />
                    {/* Oceania */}
                    <path
                      d="M622,318 L698,324 L712,382 L642,388 Z"
                      fill="currentColor"
                      fillOpacity="0.05"
                      stroke="currentColor"
                      strokeOpacity="0.14"
                      strokeWidth="1"
                    />

                    {/* Expansion Trajectory Arcs: Pakistan -> GCC -> Europe -> North America */}
                    <path
                      d="M 548 220 Q 515 204 486 218"
                      fill="none"
                      stroke="#C9A96E"
                      strokeWidth="1.6"
                      strokeDasharray="4 4"
                      strokeOpacity="0.85"
                    />
                    <path
                      d="M 486 218 Q 436 168 388 148"
                      fill="none"
                      stroke="#C9A96E"
                      strokeWidth="1.4"
                      strokeDasharray="4 4"
                      strokeOpacity="0.7"
                    />
                    <path
                      d="M 388 148 Q 275 112 168 158"
                      fill="none"
                      stroke="#C9A96E"
                      strokeWidth="1.2"
                      strokeDasharray="4 5"
                      strokeOpacity="0.55"
                    />

                    {/* Market Coordinates */}
                    {/* 1. Pakistan */}
                    <g
                      className="cursor-pointer"
                      onClick={() => setActiveMarket('pakistan')}
                    >
                      {activeMarket === 'pakistan' && (
                        <circle cx="548" cy="220" r="34" fill="url(#goldGlow)" />
                      )}
                      <circle
                        cx="548"
                        cy="220"
                        r={activeMarket === 'pakistan' ? '7' : '5'}
                        fill="#C9A96E"
                      />
                      <circle
                        cx="548"
                        cy="220"
                        r="14"
                        fill="none"
                        stroke="#C9A96E"
                        strokeOpacity={activeMarket === 'pakistan' ? '0.85' : '0.35'}
                      />
                      <text
                        x="564"
                        y="216"
                        fill="currentColor"
                        fontSize="12"
                        letterSpacing="2"
                        fontWeight={activeMarket === 'pakistan' ? '600' : '400'}
                      >
                        PAKISTAN
                      </text>
                      <text
                        x="564"
                        y="232"
                        fill="#C9A96E"
                        fontSize="9.5"
                        letterSpacing="1.6"
                      >
                        INITIAL MARKET
                      </text>
                    </g>

                    {/* 2. GCC */}
                    <g
                      className="cursor-pointer"
                      onClick={() => setActiveMarket('gcc')}
                    >
                      {activeMarket === 'gcc' && (
                        <circle cx="486" cy="218" r="32" fill="url(#goldGlow)" />
                      )}
                      <circle
                        cx="486"
                        cy="218"
                        r={activeMarket === 'gcc' ? '6.5' : '4.5'}
                        fill="#C9A96E"
                      />
                      <circle
                        cx="486"
                        cy="218"
                        r="12"
                        fill="none"
                        stroke="#C9A96E"
                        strokeOpacity={activeMarket === 'gcc' ? '0.85' : '0.35'}
                      />
                      <text
                        x="456"
                        y="254"
                        fill="currentColor"
                        fontSize="11.5"
                        letterSpacing="2"
                        fontWeight={activeMarket === 'gcc' ? '600' : '400'}
                      >
                        GCC
                      </text>
                    </g>

                    {/* 3. Europe & North America */}
                    <g
                      className="cursor-pointer"
                      onClick={() => setActiveMarket('global')}
                    >
                      {activeMarket === 'global' && (
                        <>
                          <circle cx="388" cy="148" r="30" fill="url(#goldGlow)" />
                          <circle cx="168" cy="158" r="30" fill="url(#goldGlow)" />
                        </>
                      )}
                      <circle
                        cx="388"
                        cy="148"
                        r={activeMarket === 'global' ? '6' : '4'}
                        fill="#C9A96E"
                      />
                      <circle
                        cx="168"
                        cy="158"
                        r={activeMarket === 'global' ? '6' : '4'}
                        fill="#C9A96E"
                      />
                      <text
                        x="368"
                        y="128"
                        fill="currentColor"
                        fontSize="11"
                        letterSpacing="1.8"
                      >
                        EUROPE
                      </text>
                      <text
                        x="105"
                        y="138"
                        fill="currentColor"
                        fontSize="11"
                        letterSpacing="1.8"
                      >
                        NORTH AMERICA
                      </text>
                    </g>
                  </svg>
                </div>

                <div
                  className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-4 text-xs"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <span style={{ color: 'var(--text-muted)' }}>
                    Select a horizon node to inspect planned market staging.
                  </span>
                  <span
                    className="font-editorial italic text-base"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    Composed in Pakistan, envisioned globally.
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
