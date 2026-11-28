import { useState } from 'react';
import { Clock, MapPin, Phone, X } from 'lucide-react';
import type { Language } from '../types/printwell';
import { TRANSLATIONS } from '../data/translations';

interface FooterProps {
  language: Language;
}

export function Footer({ language }: FooterProps) {
  const t = TRANSLATIONS[language];
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer
      id="contacts"
      className="border-t border-white/10 bg-[#05060A] pb-12 pt-16 text-sm text-[#9CA3AF]"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-[-0.03em] text-white">
              <span>
                Print<span className="text-[#2589FF]">Well</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
              {t.footer.tagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://t.me/printwell_uz"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#2589FF]/60"
              >
                Telegram · @printwell_uz
              </a>
              <a
                href="https://instagram.com/printwell.uz"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#D4AF37]/60"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <nav aria-label="Footer navigation" className="flex flex-col gap-3">
              <a href="#about" className="w-fit transition-colors hover:text-white">
                {t.nav.about}
              </a>
              <a href="#services" className="w-fit transition-colors hover:text-white">
                {t.nav.services}
              </a>
              <a href="#ai-studio" className="w-fit transition-colors hover:text-white">
                {t.nav.studio}
              </a>
              <a href="#projects" className="w-fit transition-colors hover:text-white">
                {t.nav.projects}
              </a>
              <a href="#quote" className="w-fit transition-colors hover:text-white">
                {t.nav.cta}
              </a>
            </nav>
          </div>

          {/* Tashkent Facility Contacts */}
          <div className="space-y-4 md:col-span-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <div>
                <div className="text-xs text-[#6B7280]">{t.footer.addressLabel}</div>
                <div className="mt-0.5 font-medium text-white">{t.footer.addressValue}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <div>
                <div className="text-xs text-[#6B7280]">{t.footer.phoneLabel}</div>
                <a
                  href="tel:+998909035552"
                  className="mt-0.5 block font-mono-tech font-semibold text-white hover:text-[#F3E5AB]"
                >
                  +998 90 903 55 52
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <div>
                <div className="text-xs text-[#6B7280]">{t.footer.hoursLabel}</div>
                <div className="mt-0.5 text-white/90">{t.footer.hoursValue}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#6B7280] sm:flex-row sm:items-center">
          <span>{t.footer.rights}</span>
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="text-[#9CA3AF] underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer"
          >
            {t.footer.privacy}
          </button>
        </div>
      </div>

      {/* Privacy Policy 2025 Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.footer.privacyModalTitle}
          onClick={() => setPrivacyOpen(false)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#10131C] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-bold text-white">{t.footer.privacyModalTitle}</h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label={t.footer.closeModal}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#9CA3AF] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF]">
              {t.footer.privacyModalBody}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="rounded-lg bg-[#1D63FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3B7BFF] cursor-pointer"
              >
                {t.footer.closeModal}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
