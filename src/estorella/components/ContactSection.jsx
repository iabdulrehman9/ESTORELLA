import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const CONTACT_CHANNELS = [
  {
    id: 'procurement',
    eyebrow: 'Supply & Craft Partners',
    title: 'Procurement Partnerships',
    description:
      'For manufacturers, suppliers, exporters, and distributors across glasswork, closures, packaging, and fragrance components.',
    email: 'procurement@estorellalifestyle.com',
    cta: 'Contact procurement',
    subject: 'ESTORELLA™ Procurement Partnership Enquiry',
  },
  {
    id: 'general',
    eyebrow: 'House & Press',
    title: 'General Enquiries',
    description:
      'For brand information, editorial features, creative collaborations, and general enquiries.',
    email: 'info@estorellalifestyle.com',
    cta: 'Send an enquiry',
    subject: 'ESTORELLA™ General Enquiry',
  },
];

export default function ContactSection() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (id, email) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Fallback silently if clipboard permission unavailable
    }
  };

  return (
    <section
      id="contact"
      className="theme-transition py-14 sm:py-20 lg:py-24"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            label="07 / CONNECT WITH ESTORELLA™"
            title="Begin a conversation."
            subtitle="Whether you craft fine materials or share our appreciation for considered design, we welcome thoughtful dialogue."
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {CONTACT_CHANNELS.map((channel, idx) => (
            <Reveal key={channel.id} delay={idx * 110}>
              <article
                className="group flex h-full flex-col justify-between border p-7 sm:p-9 transition-colors duration-500 hover:border-[#C9A96E]/60"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="space-y-4">
                  <p
                    className="text-[10px] font-medium uppercase tracking-[0.26em]"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    {channel.eyebrow}
                  </p>
                  <h3
                    className="font-editorial text-3xl font-light sm:text-4xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {channel.title}
                  </h3>
                  <p
                    className="text-sm font-light leading-relaxed sm:text-base max-w-md"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {channel.description}
                  </p>
                </div>

                <div
                  className="mt-10 space-y-6 border-t pt-6"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-sm font-light">
                      <Mail
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--accent-gold)' }}
                        strokeWidth={1.5}
                      />
                      <a
                        href={`mailto:${channel.email}?subject=${encodeURIComponent(
                          channel.subject
                        )}`}
                        className="break-all transition-colors duration-300 hover:text-[#C9A96E]"
                      >
                        {channel.email}
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(channel.id, channel.email)}
                      aria-label={`Copy ${channel.email}`}
                      className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 hover:text-[#C9A96E]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {copiedId === channel.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={1.6} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div>
                    <a
                      href={`mailto:${channel.email}?subject=${encodeURIComponent(
                        channel.subject
                      )}`}
                      className="inline-flex items-center gap-3 border px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] transition-all duration-300 hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0D0D0E] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A96E]"
                      style={{ borderColor: 'var(--border-strong)' }}
                    >
                      <span>{channel.cta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
