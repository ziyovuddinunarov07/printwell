import { useState } from 'react';
import type { MouseEvent } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import type { Language } from '../types/printwell';
import { TRANSLATIONS } from '../data/translations';
import { STUDIO_ASSETS } from '../data/assets';

interface HeroSectionProps {
  language: Language;
  onStartStudio: () => void;
  onStartQuote: () => void;
}

export function HeroSection({ language, onStartStudio, onStartQuote }: HeroSectionProps) {
  const t = TRANSLATIONS[language];
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  const [boxImageError, setBoxImageError] = useState(false);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 10,
      rotateY: (x - 0.5) * 12,
      glowX: Math.round(x * 100),
      glowY: Math.round(y * 100),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  const metrics = [
    { value: t.hero.metrics.yearsValue, label: t.hero.metrics.yearsLabel },
    { value: t.hero.metrics.ordersValue, label: t.hero.metrics.ordersLabel },
    { value: t.hero.metrics.clientsValue, label: t.hero.metrics.clientsLabel },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#07080C]"
    >
      {/* Multi-layered Atmospheric Dark Studio Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={STUDIO_ASSETS.heroStudioBackdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-35 mix-blend-lighten"
        />
        <div className="absolute inset-0 pw-micro-grid opacity-70" />
        {/* Deep Royal Blue Left Ambient Glow */}
        <div className="absolute -left-32 top-8 h-[520px] w-[520px] rounded-full bg-[#1D63FF]/15 blur-[130px]" />
        {/* Warm Champagne Gold Right Ambient Glow */}
        <div className="absolute -right-24 top-16 h-[480px] w-[480px] rounded-full bg-[#D4AF37]/12 blur-[130px]" />
        {/* Vignette for maximum headline contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07080C]/70 via-[#07080C]/55 to-[#07080C]" />
      </div>

      <div className="relative mx-auto max-w-[1380px] px-4 pb-16 pt-12 sm:px-6 md:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            {/* Requested Top Authority Pill Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#D1D5DB] backdrop-blur-md">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{t.hero.badge}</span>
            </div>

            {/* Authoritative Headline */}
            <h1 className="mt-6 text-[clamp(2.25rem,4.1vw,3.85rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white [text-wrap:balance]">
              {t.hero.headlinePrefix}
              <span className="text-[#2589FF]">{t.hero.headlineAccent}</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#9CA3AF] sm:text-lg">
              {t.hero.subtitle}
            </p>

            {/* Dual High-Conversion CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onStartStudio}
                className="pw-gold-shimmer inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl border border-[#D4AF37]/60 bg-gradient-to-r from-[#D4AF37] via-[#F0DF9B] to-[#C89B2B] px-6 py-3 text-sm font-bold text-[#07080C] shadow-[0_8px_32px_rgba(212,175,55,0.28)] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.hero.ctaAi}</span>
              </button>

              <button
                type="button"
                onClick={onStartQuote}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#1D63FF] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(29,99,255,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3B7BFF] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t.hero.ctaQuote}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            {/* Authority Metrics Strip */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-7 sm:gap-6">
              {metrics.map((m) => (
                <div key={m.label}>
                  <div className="text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl font-mono-tech">
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-[#9CA3AF] sm:text-[13px]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Studio Luxury Rigid Box Showcase with 3D Parallax Tilt */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: '1200px' }}
              className="relative mx-auto max-w-[640px]"
            >
              <div
                style={{
                  transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#10131C] shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
              >
                {/* Dynamic metallic sheen responding to cursor */}
                <div
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(243,229,171,0.16), transparent 55%)`,
                  }}
                  className="pointer-events-none absolute inset-0 z-10"
                />

                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0E16]">
                  {!boxImageError ? (
                    <img
                      src={STUDIO_ASSETS.heroLuxuryBox}
                      alt={t.hero.showcaseCaption}
                      referrerPolicy="no-referrer"
                      onError={() => setBoxImageError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#161B28] via-[#0B0E16] to-[#07080C] p-8 text-center">
                      <span className="pw-gold-gradient-text text-xl font-bold">PrintWell Rigid Studio Box</span>
                    </div>
                  )}

                  {/* Measured bottom scrim for legibility */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07080C]/90 via-[#07080C]/45 to-transparent" />

                  {/* Floating Post-Press Quality Badges */}
                  <div className="absolute left-4 top-4 z-20 flex flex-wrap gap-2">
                    {t.hero.floatingBadges.map((badge, index) => (
                      <span
                        key={badge}
                        className={`inline-flex items-center rounded-lg px-2.5 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-md ${
                          index === 1
                            ? 'border border-[#D4AF37]/50 bg-[#0B0E16]/80 text-[#F3E5AB]'
                            : 'border border-white/15 bg-[#0B0E16]/75 text-white/90'
                        }`}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Subtle architectural caption */}
                  <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between gap-3">
                    <p className="text-xs font-medium text-[#D1D5DB] sm:text-[13px]">
                      {t.hero.showcaseCaption}
                    </p>
                    <span className="hidden shrink-0 font-mono-tech text-[11px] text-[#D4AF37] sm:inline">
                      TASHKENT · EST. 2005
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
