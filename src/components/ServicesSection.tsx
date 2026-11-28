import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Language, QuoteProductTypeKey } from '../types/printwell';
import { TRANSLATIONS } from '../data/translations';
import { STUDIO_ASSETS } from '../data/assets';

interface ServicesSectionProps {
  language: Language;
  onSelectServiceQuote: (productType: QuoteProductTypeKey, serviceName: string) => void;
}

interface ServiceCardSpec {
  id: 'carton' | 'finishing' | 'tags' | 'print';
  num: string;
  image: string;
  imagePosition?: string;
  exclusive?: boolean;
  quoteProductType: QuoteProductTypeKey;
}

const SERVICE_CARDS: ServiceCardSpec[] = [
  {
    id: 'carton',
    num: '01',
    image: STUDIO_ASSETS.serviceCarton,
    quoteProductType: 'carton_boxes',
  },
  {
    id: 'finishing',
    num: '02',
    image: STUDIO_ASSETS.serviceFinishing,
    imagePosition: 'object-bottom',
    exclusive: true,
    quoteProductType: 'premium_finishing',
  },
  {
    id: 'tags',
    num: '03',
    image: STUDIO_ASSETS.serviceTags,
    quoteProductType: 'tags_labels',
  },
  {
    id: 'print',
    num: '04',
    image: STUDIO_ASSETS.serviceCommercial,
    quoteProductType: 'catalogs_brochures',
  },
];

export function ServicesSection({ language, onSelectServiceQuote }: ServicesSectionProps) {
  const t = TRANSLATIONS[language];
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="services" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#D4AF37]">
              {t.services.kicker}
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-white [text-wrap:balance]">
              {t.services.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9CA3AF] sm:text-[15px]">
            {t.services.subtitle}
          </p>
        </div>

        {/* 4 Architectural Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:gap-7">
          {SERVICE_CARDS.map((card) => {
            const copy = t.services.items[card.id];
            const isExclusive = Boolean(card.exclusive);

            return (
              <article
                key={card.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#10131C]/85 transition-all duration-300 hover:-translate-y-1 ${
                  isExclusive
                    ? 'border-[#D4AF37]/35 hover:border-[#D4AF37]/70 hover:shadow-[0_24px_60px_rgba(212,175,55,0.12)]'
                    : 'border-white/10 hover:border-[#1D63FF]/50 hover:shadow-[0_24px_60px_rgba(29,99,255,0.12)]'
                }`}
              >
                {/* Studio Visual Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0D14]">
                  {!failedImages[card.id] ? (
                    <img
                      src={card.image}
                      alt={copy.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [card.id]: true }))
                      }
                      className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
                        isExclusive
                          ? 'scale-[1.68] origin-bottom-left object-left-bottom group-hover:scale-[1.74]'
                          : 'object-center group-hover:scale-[1.04]'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#171C2B] to-[#090B11] p-6">
                      <span className="font-mono-tech text-sm text-[#D4AF37]">{copy.title}</span>
                    </div>
                  )}

                  <div
                    className={`pointer-events-none absolute inset-0 ${
                      isExclusive
                        ? 'bg-gradient-to-t from-[#10131C] via-transparent to-[#07080C]/55'
                        : 'bg-gradient-to-t from-[#10131C] via-transparent to-black/25'
                    }`}
                  />

                  <div className="absolute left-5 top-4 flex items-center gap-3">
                    <span className="font-mono-tech text-xs font-semibold text-white/75">
                      {card.num}
                    </span>
                    {isExclusive && (
                      <span className="rounded-md bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-[#07080C] shadow-sm">
                        {t.services.exclusiveBadge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                      {copy.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-[15px]">
                      {copy.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                    <span className="text-xs font-medium text-[#B8C0CC]">
                      {copy.spec}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectServiceQuote(card.quoteProductType, copy.title)}
                      className={`inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        isExclusive
                          ? 'text-[#F3E5AB] hover:text-white'
                          : 'text-[#3B82F6] hover:text-white'
                      }`}
                    >
                      <span>{t.services.actionLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
