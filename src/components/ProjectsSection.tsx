import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Language, QuoteProductTypeKey } from '../types/printwell';
import { TRANSLATIONS } from '../data/translations';
import { PORTFOLIO_CASES } from '../data/assets';

interface ProjectsSectionProps {
  language: Language;
  onOrderSimilar: (productType: QuoteProductTypeKey, projectTitle: string) => void;
}

type ProjectFilter = 'all' | 'packaging' | 'finishing' | 'print';

export function ProjectsSection({ language, onOrderSimilar }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const t = TRANSLATIONS[language];

  const visibleCases =
    filter === 'all'
      ? PORTFOLIO_CASES
      : PORTFOLIO_CASES.filter((item) => item.category === filter);

  const filterButtons: { id: ProjectFilter; label: string }[] = [
    { id: 'all', label: t.projects.filters.all },
    { id: 'packaging', label: t.projects.filters.packaging },
    { id: 'finishing', label: t.projects.filters.finishing },
    { id: 'print', label: t.projects.filters.print },
  ];

  const mapCategoryToQuoteType = (category: 'packaging' | 'finishing' | 'print'): QuoteProductTypeKey => {
    if (category === 'finishing') return 'premium_finishing';
    if (category === 'print') return 'catalogs_brochures';
    return 'carton_boxes';
  };

  return (
    <section id="projects" className="scroll-mt-20 border-t border-white/[0.07] bg-[#080A10] py-20 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#D4AF37]">
              {t.projects.kicker}
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-white [text-wrap:balance]">
              {t.projects.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-[15px]">
              {t.projects.subtitle}
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label={t.projects.kicker}
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-1"
          >
            {filterButtons.map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(btn.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1D63FF] text-white shadow-[0_0_18px_rgba(29,99,255,0.4)]'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Study Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleCases.map((project) => (
            <article
              key={project.id}
              className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-[#10131C]/80 transition-colors duration-200 hover:border-white/20 sm:grid-cols-12"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0E16] sm:col-span-5 sm:aspect-auto sm:h-full">
                <img
                  src={project.image}
                  alt={`${project.client} — ${project.title[language]}`}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-transform duration-500 ${
                    project.category === 'finishing'
                      ? 'scale-[1.7] origin-bottom-left object-left-bottom group-hover:scale-[1.76]'
                      : 'object-center group-hover:scale-105'
                  }`}
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#9CA3AF]">
                    <span className="font-extrabold tracking-[0.18em] text-[#F3E5AB]">
                      {project.client}
                    </span>
                    <span className="font-mono-tech">
                      {project.year} · {t.projects.printRunLabel}: {project.printRun}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold leading-snug tracking-[-0.02em] text-white">
                    {project.title[language]}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                    {project.summary[language]}
                  </p>

                  <p className="mt-4 text-xs text-[#B8C0CC]">
                    {project.specs[language]}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  <span className="font-mono-tech text-xs text-emerald-400">
                    {project.outcome[language]}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      onOrderSimilar(
                        mapCategoryToQuoteType(project.category),
                        `${project.client} — ${project.title[language]}`
                      )
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#3B82F6] transition-colors hover:text-white whitespace-nowrap cursor-pointer"
                  >
                    <span>{t.projects.orderSimilar}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
