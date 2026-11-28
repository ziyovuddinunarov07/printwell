import type { Language } from '../types/printwell';
import { TRANSLATIONS } from '../data/translations';

interface AboutPillarsSectionProps {
  language: Language;
}

export function AboutPillarsSection({ language }: AboutPillarsSectionProps) {
  const t = TRANSLATIONS[language];

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-white/[0.08] bg-[#090B11] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#D4AF37]">
            {t.about.kicker}
          </p>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-white [text-wrap:balance]">
            {t.about.title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.about.pillars.map((pillar) => (
            <div
              key={pillar.num}
              className="rounded-2xl border border-white/10 bg-[#10131C]/75 p-7 transition-colors duration-200 hover:border-[#D4AF37]/40"
            >
              <div className="font-mono-tech text-2xl font-bold pw-gold-gradient-text">
                {pillar.num}
              </div>
              <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-white">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
