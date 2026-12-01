import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Our Story', href: '#our-story', id: 'our-story' },
  { label: 'Design Vision', href: '#design-vision', id: 'design-vision' },
  { label: 'Our Journey', href: '#our-journey', id: 'our-journey' },
  { label: 'Our Reach', href: '#our-reach', id: 'our-reach' },
  { label: 'Your Preferences', href: '#preferences', id: 'preferences' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({
  theme,
  onToggleTheme,
  scrolled,
  progress,
  activeSection,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToTarget = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // When transparent over the dark hero, keep header ink warm ivory
  const overDarkHero = !scrolled && !mobileOpen;

  return (
    <>
      {/* Subtle Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] pointer-events-none"
      >
        <div
          className="h-full transition-[width] duration-150 ease-out"
          style={{
            width: `${progress}%`,
            backgroundColor: 'var(--accent-gold)',
          }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'backdrop-blur-md border-b' : 'bg-transparent border-b border-transparent'
        }`}
        style={{
          backgroundColor: scrolled ? 'var(--header-scrolled)' : 'transparent',
          borderColor: scrolled ? 'var(--border-hairline)' : 'transparent',
          color: overDarkHero ? '#F4EFE6' : 'var(--text-primary)',
        }}
      >
        <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => scrollToTarget(e, '#hero')}
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E] rounded-sm"
            aria-label="ESTORELLA™ Home"
          >
            <img
              src="/images/estorella-logo.png"
              alt="ESTORELLA™ Lifestyle"
              className={`h-11 sm:h-13 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] ${
                overDarkHero || theme === 'dark'
                  ? 'drop-shadow-[0_1px_10px_rgba(250,247,242,0.28)]'
                  : 'drop-shadow-[0_1px_4px_rgba(23,22,20,0.12)]'
              }`}
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => scrollToTarget(e, item.href)}
                  className="relative py-1 text-[12px] font-normal uppercase tracking-[0.16em] transition-opacity duration-300 hover:opacity-100 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E]"
                  style={{
                    opacity: isActive ? 1 : overDarkHero ? 0.78 : 0.72,
                    color: isActive
                      ? overDarkHero
                        ? '#DFC38E'
                        : 'var(--accent-gold)'
                      : 'inherit',
                  }}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] transition-all duration-500 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                    style={{ backgroundColor: 'var(--accent-gold)' }}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Utilities: Theme Toggle + Subtle CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light ivory theme' : 'Switch to dark charcoal theme'
              }
              title={theme === 'dark' ? 'Light ivory mode' : 'Dark charcoal mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E]"
              style={{
                borderColor: overDarkHero
                  ? 'rgba(244, 239, 230, 0.24)'
                  : 'var(--border-hairline)',
                color: overDarkHero ? '#F4EFE6' : 'var(--text-primary)',
              }}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" strokeWidth={1.5} /> : <Moon className="h-4 w-4" strokeWidth={1.5} />}
            </button>

            <a
              href="#preferences"
              onClick={(e) => scrollToTarget(e, '#preferences')}
              className="hidden sm:inline-flex items-center gap-2 border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 hover:border-[#C9A96E] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E]"
              style={{
                borderColor: overDarkHero
                  ? 'rgba(201, 169, 110, 0.55)'
                  : 'var(--border-strong)',
                color: overDarkHero ? '#F4EFE6' : 'var(--text-primary)',
              }}
            >
              <span>Shape our vision</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="flex xl:hidden h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E]"
              style={{
                borderColor: overDarkHero
                  ? 'rgba(244, 239, 230, 0.24)'
                  : 'var(--border-hairline)',
              }}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Menu Overlay */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 xl:hidden transition-all duration-500 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        style={{
          backgroundColor: 'var(--bg-primary)',
          color: 'var(--text-primary)',
        }}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-28 pb-10 sm:px-10">
          <div className="flex flex-col gap-5">
            <p
              className="text-[10px] uppercase tracking-[0.3em]"
              style={{ color: 'var(--accent-gold)' }}
            >
              Navigation
            </p>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => scrollToTarget(e, item.href)}
                  className="group flex items-baseline justify-between border-b pb-3 transition-transform duration-500"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    transitionDelay: mobileOpen ? `${idx * 45}ms` : '0ms',
                    transform: mobileOpen ? 'translateY(0)' : 'translateY(12px)',
                  }}
                >
                  <span className="font-editorial text-3xl font-light tracking-wide">
                    {item.label}
                  </span>
                  <span
                    className="text-xs tracking-[0.2em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-5 border-t pt-6" style={{ borderColor: 'var(--border-hairline)' }}>
            <a
              href="#preferences"
              onClick={(e) => scrollToTarget(e, '#preferences')}
              className="flex w-full items-center justify-center gap-2 py-3.5 text-xs font-medium uppercase tracking-[0.22em]"
              style={{
                backgroundColor: 'var(--accent-gold)',
                color: '#0D0D0E',
              }}
            >
              <span>Shape our vision</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <p
              className="text-center text-xs tracking-[0.18em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              ESTORELLA™ · Stay Present.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
