import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import type { Language } from '../types/printwell';
import { TRANSLATIONS } from '../data/translations';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onQuoteClick: () => void;
}

const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'ru', label: 'RU' },
  { id: 'uz', label: 'UZ' },
  { id: 'en', label: 'EN' },
];

export function Header({ language, onLanguageChange, onQuoteClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#ai-studio', label: t.nav.studio },
    { href: '#projects', label: t.nav.projects },
    { href: '#contacts', label: t.nav.contacts },
  ];

  const handleMobileNav = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07080C]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[74px] lg:gap-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63FF] rounded-lg"
          aria-label="PrintWell"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-gradient-to-br from-[#161B28] to-[#0B0E16] shadow-[0_0_20px_rgba(29,99,255,0.2)] transition-transform duration-200 group-hover:scale-[1.03]">
            <svg
              viewBox="0 0 28 28"
              className="h-5 w-5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 6.5L14 2.5L23 6.5V15.5L14 25.5L5 15.5V6.5Z"
                stroke="url(#pwMarkGold)"
                strokeWidth="1.6"
              />
              <path
                d="M9.5 11.2H14.6C16.4 11.2 17.5 12.1 17.5 13.7C17.5 15.3 16.4 16.2 14.6 16.2H11.8V19.6H9.5V11.2Z"
                fill="#FFFFFF"
              />
              <defs>
                <linearGradient id="pwMarkGold" x1="5" y1="2.5" x2="23" y2="25.5" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F3E5AB" />
                  <stop offset="0.55" stopColor="#D4AF37" />
                  <stop offset="1" stopColor="#1D63FF" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="text-lg font-extrabold tracking-[-0.03em] text-white whitespace-nowrap">
            Print<span className="text-[#2589FF]">Well</span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          aria-label="Primary"
          className="hidden xl:flex items-center gap-6 text-[13.5px] font-medium text-[#B8C0CC]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#2589FF] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher, Socials, Direct Phone & Primary CTA */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
          {/* Social Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-1.5">
            <a
              href="https://t.me/printwell_uz"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram @printwell_uz"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9CA3AF] transition-colors duration-200 hover:border-[#2589FF]/50 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M21.9 4.6c.3-1.2-.5-1.8-1.6-1.4L2.6 10c-1.2.5-1.2 1.2-.2 1.5l4.5 1.4 10.5-6.6c.5-.3.9-.1.6.2l-8.5 7.7-.3 4.7c.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l2.9-14.3z" />
              </svg>
            </a>
            <a
              href="https://instagram.com/printwell.uz"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram PrintWell"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9CA3AF] transition-colors duration-200 hover:border-[#D4AF37]/50 hover:text-[#F3E5AB]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>

          {/* Interactive RU | UZ | EN Segmented Control */}
          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-lg border border-white/10 bg-white/[0.04] p-0.5"
          >
            {LANGUAGES.map((item) => {
              const active = language === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onLanguageChange(item.id)}
                  aria-pressed={active}
                  className={`px-2 py-1 text-xs font-semibold tracking-wide rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-b from-[#D4AF37] to-[#B89022] text-[#07080C]'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Clickable Phone Number */}
          <a
            href="tel:+998909035552"
            className="hidden md:flex items-center gap-1.5 text-[13px] font-semibold text-white/90 transition-colors hover:text-[#F3E5AB] whitespace-nowrap shrink-0 font-mono-tech"
          >
            <Phone className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>+998 90 903 55 52</span>
          </a>

          {/* Primary Royal Blue CTA */}
          <button
            type="button"
            onClick={onQuoteClick}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#1D63FF] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_0_24px_rgba(29,99,255,0.42)] transition-all duration-200 hover:bg-[#3B7BFF] hover:shadow-[0_0_32px_rgba(59,123,255,0.58)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E5AB]"
          >
            {t.nav.cta}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={t.nav.menuLabel}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-white xl:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0A0D14]/98 px-5 pb-6 pt-4 backdrop-blur-2xl xl:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNav}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#D1D5DB] transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
            <a
              href="tel:+998909035552"
              className="flex min-h-[44px] items-center gap-2 px-3 text-sm font-semibold text-[#F3E5AB] font-mono-tech"
            >
              <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              +998 90 903 55 52
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onQuoteClick();
              }}
              className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#1D63FF] px-5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(29,99,255,0.4)] transition-colors hover:bg-[#3B7BFF] cursor-pointer"
            >
              {t.nav.cta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
