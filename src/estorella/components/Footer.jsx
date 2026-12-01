import React, { useState } from 'react';
import { X } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'Our Story', href: '#our-story' },
  { label: 'Design Vision', href: '#design-vision' },
  { label: 'Our Journey', href: '#our-journey' },
  { label: 'Our Reach', href: '#our-reach' },
  { label: 'Your Preferences', href: '#preferences' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/estorellalifestyle/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/estorellalifestyle/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@estorellalifestyle',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/estorella-lifestyle/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@estorellalifestyle',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6Z" />
      </svg>
    ),
  },
];

export default function Footer({ theme = 'dark' }) {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const handleAnchor = (e, href) => {
    e.preventDefault();
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <footer
        className="theme-transition border-t py-12 sm:py-14"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderColor: 'var(--border-hairline)',
          color: 'var(--text-primary)',
        }}
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 lg:items-start">
            {/* Brand Logo & Tagline */}
            <div className="lg:col-span-4 space-y-4">
              <a
                href="#hero"
                onClick={(e) => handleAnchor(e, '#hero')}
                className="inline-block focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E] rounded-sm"
                aria-label="Back to top — ESTORELLA™ Lifestyle"
              >
                <img
                  src="/images/estorella-logo.png"
                  alt="ESTORELLA™ Lifestyle"
                  className={`h-14 sm:h-16 w-auto object-contain transition-transform duration-300 hover:scale-[1.02] ${
                    theme === 'dark'
                      ? 'drop-shadow-[0_1px_12px_rgba(250,247,242,0.28)]'
                      : 'drop-shadow-[0_1px_4px_rgba(23,22,20,0.12)]'
                  }`}
                />
              </a>
              <p
                className="font-editorial text-xl italic font-light"
                style={{ color: 'var(--accent-gold)' }}
              >
                Stay Present.
              </p>
              <p
                className="max-w-xs text-xs font-light leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                An emerging luxury fragrance and lifestyle house exploring bottle
                architecture, tactile materials, and considered presentation.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-4">
              <p
                className="text-[10px] font-medium uppercase tracking-[0.26em]"
                style={{ color: 'var(--accent-gold)' }}
              >
                Explore
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-y-3 gap-x-6 text-xs font-light">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleAnchor(e, item.href)}
                      className="transition-colors duration-300 hover:text-[#C9A96E]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Privacy */}
            <div className="lg:col-span-4 space-y-4">
              <p
                className="text-[10px] font-medium uppercase tracking-[0.26em]"
                style={{ color: 'var(--accent-gold)' }}
              >
                House Contact
              </p>
              <div className="space-y-2 text-xs font-light">
                <p>
                  <a
                    href="mailto:info@estorellalifestyle.com"
                    className="transition-colors duration-300 hover:text-[#C9A96E]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    info@estorellalifestyle.com
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:procurement@estorellalifestyle.com"
                    className="transition-colors duration-300 hover:text-[#C9A96E]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    procurement@estorellalifestyle.com
                  </a>
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(true)}
                  className="border-b pb-0.5 text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 hover:text-[#C9A96E]"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Privacy Information
                </button>
              </div>

              {/* Social Links */}
              <div className="pt-3">
                <p
                  className="text-[10px] font-medium uppercase tracking-[0.26em] mb-3"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Follow the House
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`ESTORELLA™ on ${social.name}`}
                      title={social.name}
                      className="flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A96E] hover:text-[#C9A96E] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E]"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Design Study Disclaimer */}
          <div
            className="mt-10 flex flex-col gap-3 border-t pt-6 text-[11px] font-light sm:flex-row sm:items-center sm:justify-between"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-muted)',
            }}
          >
            <p>© {new Date().getFullYear()} ESTORELLA™ Lifestyle. All rights reserved.</p>
            <p className="max-w-xl sm:text-right">
              Design Study Notice: All bottle silhouettes, visual boards, and olfactory
              directions displayed on this website are exploratory concepts and are not
              for commercial sale.
            </p>
          </div>
        </div>
      </footer>

      {/* Privacy Information Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setPrivacyOpen(false)}
            className="animate-modal-backdrop fixed inset-0 bg-[#070708]/80 backdrop-blur-sm"
          />
          <div
            className="animate-modal-panel relative z-10 w-full max-w-lg border p-8 sm:p-10 space-y-5"
            style={{
              backgroundColor: 'var(--bg-primary)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p
                  className="text-[10px] uppercase tracking-[0.26em]"
                  style={{ color: 'var(--accent-gold)' }}
                >
                  ESTORELLA™ Lifestyle
                </p>
                <h3
                  id="privacy-modal-title"
                  className="font-editorial mt-1 text-3xl font-light"
                >
                  Privacy Information
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy information"
                className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:border-[#C9A96E]"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div
              className="space-y-3 text-sm font-light leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              <p>
                Information shared through the ESTORELLA™ fragrance preference
                survey is collected solely to understand community scent preferences,
                desired bottle aesthetics, and regional interest during our brand
                development phase.
              </p>
              <p>
                We never sell or rent your personal contact details. Marketing or
                launch updates are sent strictly when you opt in separately, and you
                may request removal of your preferences at any time by writing to{' '}
                <a
                  href="mailto:info@estorellalifestyle.com"
                  className="underline"
                  style={{ color: 'var(--accent-gold)' }}
                >
                  info@estorellalifestyle.com
                </a>
                .
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="border px-6 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-colors hover:border-[#C9A96E]"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
