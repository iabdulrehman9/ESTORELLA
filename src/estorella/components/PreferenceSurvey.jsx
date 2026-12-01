import React, { useState } from 'react';
import { Check, CheckCircle2, ChevronDown } from 'lucide-react';
import {
  FRAGRANCE_FAMILIES,
  INITIAL_SURVEY_FORM,
  INTENSITY_OPTIONS,
  OCCASION_OPTIONS,
  REGION_OPTIONS,
} from '../data/concepts';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function PreferenceSurvey({
  form,
  setForm,
  submittedData,
  setSubmittedData,
}) {
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};
    const emailTrimmed = form.email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Please provide an email address so we may keep in touch.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.privacyConsent) {
      nextErrors.privacyConsent =
        'Please confirm your consent to our privacy handling to submit your preferences.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Submit to Netlify Forms when hosted on Netlify; fail silently in local dev
    try {
      const payload = new URLSearchParams({
        'form-name': 'estorella-preferences',
        firstName: form.firstName,
        email: form.email,
        phone: form.phone,
        region: form.region,
        family: form.family,
        intensity: form.intensity,
        occasion: form.occasion,
        dislikedNotes: form.dislikedNotes,
        wishes: form.wishes,
        privacyConsent: String(form.privacyConsent),
        marketingConsent: String(form.marketingConsent),
      });

      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });
    } catch {
      // Local dev preview continues cleanly to confirmation state
    }

    setSubmittedData({
      ...form,
      submittedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    });
  };

  const handleReset = () => {
    setForm(INITIAL_SURVEY_FORM);
    setErrors({});
    setSubmittedData(null);
  };

  const inputBaseClass =
    'w-full border-b bg-transparent py-3 text-sm font-light outline-none transition-colors duration-300 focus:border-[#C9A96E] placeholder:opacity-50';

  const selectBaseClass =
    'w-full appearance-none border-b bg-transparent py-3 pr-8 text-sm font-light outline-none transition-colors duration-300 focus:border-[#C9A96E] cursor-pointer';

  return (
    <section
      id="preferences"
      className="theme-transition py-14 sm:py-20 lg:py-24 border-b"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Invitation */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeader
              label="06 / THE ESTORELLA™ COMMUNITY"
              title="Tell us what moves you."
              subtitle="We believe a fragrance house should listen before it speaks. Share your scent sensibilities to help shape our inaugural compositions and presentation."
            />

            <Reveal delay={180}>
              <div
                className="border p-6 sm:p-8 space-y-4"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <p
                  className="text-[10px] font-medium uppercase tracking-[0.26em]"
                  style={{ color: 'var(--accent-gold)' }}
                >
                  Creative Participation
                </p>
                <p
                  className="text-sm font-light leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Your responses directly inform how we balance intensity, select
                  botanical and resinous profiles, and tailor our early releases for
                  the climates and rituals you cherish most.
                </p>
                <p
                  className="font-editorial text-lg italic"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Takes less than two minutes.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Survey Form / Confirmation State */}
          <div className="lg:col-span-7">
            <Reveal delay={140}>
              <div
                className="border p-6 sm:p-8 lg:p-10"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                {submittedData ? (
                  <div className="py-8 space-y-8" role="status" aria-live="polite">
                    <div className="flex items-start gap-4">
                      <CheckCircle2
                        className="h-7 w-7 shrink-0 mt-1"
                        style={{ color: 'var(--accent-gold)' }}
                        strokeWidth={1.4}
                      />
                      <div>
                        <p
                          className="text-[11px] uppercase tracking-[0.26em]"
                          style={{ color: 'var(--accent-gold)' }}
                        >
                          Preferences Received
                        </p>
                        <h3 className="font-editorial mt-2 text-3xl font-light sm:text-4xl">
                          Thank you
                          {submittedData.firstName
                            ? `, ${submittedData.firstName}`
                            : ''}
                          . Your voice is part of the house.
                        </h3>
                        <p
                          className="mt-3 text-sm font-light leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          We have recorded your fragrance preferences on{' '}
                          {submittedData.submittedAt}. When ESTORELLA™ moves closer
                          to its inaugural release, our earliest community voices
                          will be the first to know.
                        </p>
                      </div>
                    </div>

                    <div
                      className="grid grid-cols-1 gap-4 border-t border-b py-6 sm:grid-cols-2 text-sm font-light"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <div>
                        <span
                          className="block text-[10px] uppercase tracking-[0.22em]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Email
                        </span>
                        <span className="mt-1 block">{submittedData.email}</span>
                      </div>
                      <div>
                        <span
                          className="block text-[10px] uppercase tracking-[0.22em]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Fragrance Family
                        </span>
                        <span className="mt-1 block">
                          {submittedData.family || 'Open to discovery'}
                        </span>
                      </div>
                      <div>
                        <span
                          className="block text-[10px] uppercase tracking-[0.22em]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Preferred Intensity
                        </span>
                        <span className="mt-1 block">
                          {submittedData.intensity || 'Not specified'}
                        </span>
                      </div>
                      <div>
                        <span
                          className="block text-[10px] uppercase tracking-[0.22em]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Region
                        </span>
                        <span className="mt-1 block">
                          {submittedData.region || 'Not specified'}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="border px-6 py-3 text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 hover:border-[#C9A96E]"
                      style={{ borderColor: 'var(--border-strong)' }}
                    >
                      Submit another preference profile
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-8">
                    {/* Row 1: First Name & Email */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="survey-first-name"
                          className="block text-[10px] font-medium uppercase tracking-[0.22em]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          First name <span className="opacity-60">(Optional)</span>
                        </label>
                        <input
                          id="survey-first-name"
                          type="text"
                          value={form.firstName}
                          onChange={(e) => handleChange('firstName', e.target.value)}
                          placeholder="e.g. Ayesha"
                          className={inputBaseClass}
                          style={{
                            borderColor: 'var(--border-hairline)',
                            color: 'var(--text-primary)',
                          }}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="survey-email"
                          className="block text-[10px] font-medium uppercase tracking-[0.22em]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Email address{' '}
                          <span style={{ color: 'var(--accent-gold)' }}>*</span>
                        </label>
                        <input
                          id="survey-email"
                          type="email"
                          required
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder="you@example.com"
                          className={inputBaseClass}
                          style={{
                            borderColor: errors.email
                              ? '#C45B4D'
                              : 'var(--border-hairline)',
                            color: 'var(--text-primary)',
                          }}
                        />
                        {errors.email && (
                          <p
                            id="email-error"
                            className="mt-2 text-xs text-[#C45B4D]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 2: Contact Number & Region */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="survey-phone"
                          className="block text-[10px] font-medium uppercase tracking-[0.22em]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Contact number <span className="opacity-60">(Optional)</span>
                        </label>
                        <input
                          id="survey-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          placeholder="+92 300 0000000"
                          className={inputBaseClass}
                          style={{
                            borderColor: 'var(--border-hairline)',
                            color: 'var(--text-primary)',
                          }}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="survey-region"
                          className="block text-[10px] font-medium uppercase tracking-[0.22em]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Region
                        </label>
                        <div className="relative">
                          <select
                            id="survey-region"
                            value={form.region}
                            onChange={(e) => handleChange('region', e.target.value)}
                            className={selectBaseClass}
                            style={{
                              borderColor: 'var(--border-hairline)',
                              color: form.region
                                ? 'var(--text-primary)'
                                : 'var(--text-muted)',
                            }}
                          >
                            <option value="" style={{ backgroundColor: 'var(--bg-primary)' }}>
                              Select your region
                            </option>
                            {REGION_OPTIONS.map((opt) => (
                              <option
                                key={opt}
                                value={opt}
                                style={{
                                  backgroundColor: 'var(--bg-primary)',
                                  color: 'var(--text-primary)',
                                }}
                              >
                                {opt}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-1 top-3.5 h-4 w-4 opacity-60"
                            strokeWidth={1.5}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Row 3: Fragrance Family & Preferred Intensity */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="survey-family"
                          className="block text-[10px] font-medium uppercase tracking-[0.22em]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Favourite fragrance family
                        </label>
                        <div className="relative">
                          <select
                            id="survey-family"
                            value={form.family}
                            onChange={(e) => handleChange('family', e.target.value)}
                            className={selectBaseClass}
                            style={{
                              borderColor: 'var(--border-hairline)',
                              color: form.family
                                ? 'var(--text-primary)'
                                : 'var(--text-muted)',
                            }}
                          >
                            <option value="" style={{ backgroundColor: 'var(--bg-primary)' }}>
                              Select a scent family
                            </option>
                            {FRAGRANCE_FAMILIES.map((opt) => (
                              <option
                                key={opt}
                                value={opt}
                                style={{
                                  backgroundColor: 'var(--bg-primary)',
                                  color: 'var(--text-primary)',
                                }}
                              >
                                {opt}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-1 top-3.5 h-4 w-4 opacity-60"
                            strokeWidth={1.5}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="survey-intensity"
                          className="block text-[10px] font-medium uppercase tracking-[0.22em]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Preferred intensity
                        </label>
                        <div className="relative">
                          <select
                            id="survey-intensity"
                            value={form.intensity}
                            onChange={(e) => handleChange('intensity', e.target.value)}
                            className={selectBaseClass}
                            style={{
                              borderColor: 'var(--border-hairline)',
                              color: form.intensity
                                ? 'var(--text-primary)'
                                : 'var(--text-muted)',
                            }}
                          >
                            <option value="" style={{ backgroundColor: 'var(--bg-primary)' }}>
                              Select concentration feel
                            </option>
                            {INTENSITY_OPTIONS.map((opt) => (
                              <option
                                key={opt}
                                value={opt}
                                style={{
                                  backgroundColor: 'var(--bg-primary)',
                                  color: 'var(--text-primary)',
                                }}
                              >
                                {opt}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-1 top-3.5 h-4 w-4 opacity-60"
                            strokeWidth={1.5}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Row 4: When do you wear fragrance & Disliked Notes */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="survey-occasion"
                          className="block text-[10px] font-medium uppercase tracking-[0.22em]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          When you wear fragrance
                        </label>
                        <div className="relative">
                          <select
                            id="survey-occasion"
                            value={form.occasion}
                            onChange={(e) => handleChange('occasion', e.target.value)}
                            className={selectBaseClass}
                            style={{
                              borderColor: 'var(--border-hairline)',
                              color: form.occasion
                                ? 'var(--text-primary)'
                                : 'var(--text-muted)',
                            }}
                          >
                            <option value="" style={{ backgroundColor: 'var(--bg-primary)' }}>
                              Select primary ritual
                            </option>
                            {OCCASION_OPTIONS.map((opt) => (
                              <option
                                key={opt}
                                value={opt}
                                style={{
                                  backgroundColor: 'var(--bg-primary)',
                                  color: 'var(--text-primary)',
                                }}
                              >
                                {opt}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-1 top-3.5 h-4 w-4 opacity-60"
                            strokeWidth={1.5}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="survey-dislikes"
                          className="block text-[10px] font-medium uppercase tracking-[0.22em]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Fragrance notes you dislike
                        </label>
                        <input
                          id="survey-dislikes"
                          type="text"
                          value={form.dislikedNotes}
                          onChange={(e) =>
                            handleChange('dislikedNotes', e.target.value)
                          }
                          placeholder="e.g. Heavy vanilla, sharp aldehydes, synthetic musk"
                          className={inputBaseClass}
                          style={{
                            borderColor: 'var(--border-hairline)',
                            color: 'var(--text-primary)',
                          }}
                        />
                      </div>
                    </div>

                    {/* Row 5: What would you love to see from Estorella */}
                    <div>
                      <label
                        htmlFor="survey-wishes"
                        className="block text-[10px] font-medium uppercase tracking-[0.22em]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        What you would love to see from ESTORELLA™
                      </label>
                      <textarea
                        id="survey-wishes"
                        rows={3}
                        value={form.wishes}
                        onChange={(e) => handleChange('wishes', e.target.value)}
                        placeholder="Share thoughts on bottle designs, discovery sets, scent moods, or gifting rituals..."
                        className={`${inputBaseClass} resize-y`}
                        style={{
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-primary)',
                        }}
                      />
                    </div>

                    {/* Consent Checkboxes */}
                    <div
                      className="space-y-4 border-t pt-6"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      {/* Required Privacy Consent */}
                      <div>
                        <label className="flex cursor-pointer items-start gap-3.5">
                          <span className="relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
                            <input
                              type="checkbox"
                              checked={form.privacyConsent}
                              onChange={(e) =>
                                handleChange('privacyConsent', e.target.checked)
                              }
                              className="peer sr-only"
                            />
                            <span
                              className="flex h-4 w-4 items-center justify-center border transition-colors duration-200"
                              style={{
                                borderColor: errors.privacyConsent
                                  ? '#C45B4D'
                                  : form.privacyConsent
                                    ? 'var(--accent-gold)'
                                    : 'var(--border-strong)',
                                backgroundColor: form.privacyConsent
                                  ? 'var(--accent-gold)'
                                  : 'transparent',
                              }}
                            >
                              {form.privacyConsent && (
                                <Check className="h-3 w-3 text-[#0D0D0E]" strokeWidth={2.4} />
                              )}
                            </span>
                          </span>
                          <span
                            className="text-xs font-light leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            I consent to ESTORELLA™ storing and reviewing my fragrance
                            preferences solely for creative research and community
                            development in accordance with the privacy notice.{' '}
                            <span style={{ color: 'var(--accent-gold)' }}>*</span>
                          </span>
                        </label>
                        {errors.privacyConsent && (
                          <p className="mt-1.5 pl-7 text-xs text-[#C45B4D]">
                            {errors.privacyConsent}
                          </p>
                        )}
                      </div>

                      {/* Optional Marketing Consent */}
                      <label className="flex cursor-pointer items-start gap-3.5">
                        <span className="relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
                          <input
                            type="checkbox"
                            checked={form.marketingConsent}
                            onChange={(e) =>
                              handleChange('marketingConsent', e.target.checked)
                            }
                            className="peer sr-only"
                          />
                          <span
                            className="flex h-4 w-4 items-center justify-center border transition-colors duration-200"
                            style={{
                              borderColor: form.marketingConsent
                                ? 'var(--accent-gold)'
                                : 'var(--border-strong)',
                              backgroundColor: form.marketingConsent
                                ? 'var(--accent-gold)'
                                : 'transparent',
                            }}
                          >
                            {form.marketingConsent && (
                              <Check className="h-3 w-3 text-[#0D0D0E]" strokeWidth={2.4} />
                            )}
                          </span>
                        </span>
                        <span
                          className="text-xs font-light leading-relaxed"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          I would also like to receive occasional journal notes,
                          private previews, and launch announcements from ESTORELLA™
                          (optional).
                        </span>
                      </label>
                    </div>

                    {/* Submit CTA */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-9 py-4 text-[11px] font-medium uppercase tracking-[0.24em] transition-opacity duration-300 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
                        style={{
                          backgroundColor: 'var(--accent-gold)',
                          color: '#0D0D0E',
                        }}
                      >
                        Share my preferences
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
