import type { Language } from '../types/printwell';
import { TRANSLATIONS } from '../data/translations';
import { TRUSTED_CLIENTS } from '../data/assets';

interface TrustedBySectionProps {
  language: Language;
}

export function TrustedBySection({ language }: TrustedBySectionProps) {
  const t = TRANSLATIONS[language];

  return (
    <section
      aria-label={t.trusted.label}
      className="border-b border-white/[0.07] bg-[#090B11]"
    >
      <div className="mx-auto max-w-[1380px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <p className="shrink-0 text-[11px] font-semibold tracking-[0.18em] text-[#7B8498]">
            {t.trusted.label}
          </p>

          <div className="grid w-full grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:flex lg:w-auto lg:flex-1 lg:items-center lg:justify-end lg:gap-12">
            {TRUSTED_CLIENTS.map((brand) => (
              <div
                key={brand}
                className="group flex items-center justify-center lg:justify-start"
              >
                <span className="select-none text-base font-extrabold tracking-[0.2em] text-white/35 transition-all duration-200 group-hover:text-white group-hover:drop-shadow-[0_0_16px_rgba(243,229,171,0.3)] sm:text-lg">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
