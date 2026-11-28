import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Loader2, Phone, Send, X } from 'lucide-react';
import type {
  Language,
  QuoteFormData,
  QuoteProductTypeKey,
  QuoteSubmissionResponse,
  QuoteValidationErrors,
  SelectedDesignHandoff,
} from '../types/printwell';
import { TRANSLATIONS } from '../data/translations';
import {
  buildHandoffFormValues,
  buildTelegramDeepLink,
  validateQuoteForm,
} from '../utils/packagingStudio';

interface QuoteFormSectionProps {
  language: Language;
  attachedDesign: SelectedDesignHandoff | null;
  onDetachDesign: () => void;
  prefillService: { productType: QuoteProductTypeKey; note: string; nonce: number } | null;
}

const PRODUCT_TYPE_KEYS: QuoteProductTypeKey[] = [
  'carton_boxes',
  'paper_bags',
  'tags_labels',
  'notebooks_folders',
  'catalogs_brochures',
  'business_cards',
  'branded_merch',
  'premium_finishing',
  'other',
];

const INITIAL_FORM: QuoteFormData = {
  name: '',
  company: '',
  phone: '',
  email: '',
  productType: 'carton_boxes',
  quantity: '',
  message: '',
};

export function QuoteFormSection({
  language,
  attachedDesign,
  onDetachDesign,
  prefillService,
}: QuoteFormSectionProps) {
  const t = TRANSLATIONS[language];
  const [formData, setFormData] = useState<QuoteFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submission, setSubmission] = useState<QuoteSubmissionResponse | null>(null);

  // 1-click AI Studio design handoff auto-fills productType, quantity & message
  useEffect(() => {
    if (!attachedDesign) return;
    const filled = buildHandoffFormValues(
      attachedDesign.concept,
      attachedDesign.config,
      language
    );
    setSubmission(null);
    setFormData((prev) => ({
      ...prev,
      company: prev.company || attachedDesign.config.brandName,
      productType: filled.productType,
      quantity: filled.quantity,
      message: filled.message,
    }));
  }, [attachedDesign, language]);

  // Direct service or portfolio card prefill
  useEffect(() => {
    if (!prefillService) return;
    setSubmission(null);
    setFormData((prev) => ({
      ...prev,
      productType: prefillService.productType,
      message: prefillService.note,
    }));
  }, [prefillService]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateQuoteForm(formData, language);
    setErrors(validation.errors);
    if (!validation.isValid) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          productType: t.quote.productTypes[formData.productType],
          attachedDesignTitle: attachedDesign
            ? `${attachedDesign.concept.editionCode} — ${attachedDesign.concept.editionTitle}`
            : undefined,
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.message || 'Submission failed');
      }
      setSubmission(payload as QuoteSubmissionResponse);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Unable to send quote request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmission(null);
    setFormData(INITIAL_FORM);
    setErrors({});
    setServerError(null);
    onDetachDesign();
  };

  return (
    <section
      id="quote"
      className="relative scroll-mt-20 border-t border-white/[0.08] bg-[#07080C] py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-0 bottom-0 h-[400px] w-[420px] rounded-full bg-[#1D63FF]/10 blur-[140px]" />
        <div className="absolute right-0 top-12 h-[360px] w-[360px] rounded-full bg-[#D4AF37]/8 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#D4AF37]">
            {t.quote.kicker}
          </p>
          <h2 className="mt-3 text-[clamp(1.85rem,3.2vw,2.85rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-white [text-wrap:balance]">
            {t.quote.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
            {t.quote.subtitle}
          </p>
        </div>

        {/* Luxury Dark Glass Form Card */}
        <div className="mt-10 rounded-3xl border border-white/12 bg-[#10131C]/85 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-8 lg:p-10">
          {submission ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>

              <h3 className="mt-5 text-2xl font-extrabold tracking-[-0.02em] text-white">
                {t.quote.success.title}
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
                {t.quote.success.subtitle}
              </p>

              <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-[#D4AF37]/35 bg-[#0A0D14] px-5 py-3">
                <span className="text-xs text-[#9CA3AF]">
                  {t.quote.success.referenceLabel}:
                </span>
                <span className="font-mono-tech text-sm font-bold text-[#F3E5AB]">
                  {submission.referenceId}
                </span>
              </div>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={buildTelegramDeepLink(formData, submission.referenceId, language)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1D63FF] px-6 py-3 text-sm font-bold text-white shadow-[0_0_28px_rgba(29,99,255,0.4)] transition-colors hover:bg-[#3B7BFF]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{t.quote.success.telegramButton}</span>
                </a>

                <a
                  href="tel:+998909035552"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-6 py-3 text-sm font-semibold text-[#F3E5AB] transition-colors hover:bg-[#D4AF37]/20"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.quote.success.callButton}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 text-xs font-semibold text-[#9CA3AF] underline-offset-4 hover:text-white hover:underline cursor-pointer"
              >
                {t.quote.success.newRequestButton}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Attached AI Design Thumbnail Badge (from 1-click AI handoff) */}
              {attachedDesign && (
                <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D4AF37]/45 bg-gradient-to-r from-[#D4AF37]/12 via-[#10131C] to-[#1D63FF]/10 p-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    {attachedDesign.concept.imageUrl && (
                      <img
                        src={attachedDesign.concept.imageUrl}
                        alt={attachedDesign.concept.editionTitle}
                        className="h-16 w-20 shrink-0 rounded-xl border border-[#D4AF37]/40 object-cover"
                      />
                    )}
                    <div>
                      <div className="text-xs font-semibold text-[#F3E5AB]">
                        {t.quote.attachedPrefix} {attachedDesign.concept.editionCode}
                      </div>
                      <div className="mt-0.5 text-sm font-bold text-white">
                        {attachedDesign.concept.editionTitle}
                      </div>
                      <div className="mt-0.5 text-xs text-[#9CA3AF]">
                        {attachedDesign.concept.dimensionsMm} · {attachedDesign.concept.finishingSpec}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onDetachDesign}
                    aria-label={t.quote.detachLabel}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#D1D5DB] hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.quote.detachLabel}</span>
                  </button>
                </div>
              )}

              {/* Form Fields Grid */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Name * */}
                <div>
                  <label htmlFor="quote-name" className="block text-xs font-semibold text-[#E5E7EB]">
                    {t.quote.fields.name}
                  </label>
                  <input
                    id="quote-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={t.quote.fields.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-2 w-full rounded-xl border bg-[#080A10] px-4 py-3 text-sm text-white placeholder-[#6B7280] focus:outline-none ${
                      errors.name
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-white/12 focus:border-[#1D63FF]'
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Company */}
                <div>
                  <label
                    htmlFor="quote-company"
                    className="block text-xs font-semibold text-[#E5E7EB]"
                  >
                    {t.quote.fields.company}
                  </label>
                  <input
                    id="quote-company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, company: e.target.value }))
                    }
                    placeholder={t.quote.fields.companyPlaceholder}
                    className="mt-2 w-full rounded-xl border border-white/12 bg-[#080A10] px-4 py-3 text-sm text-white placeholder-[#6B7280] focus:border-[#1D63FF] focus:outline-none"
                  />
                </div>

                {/* Phone * */}
                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-xs font-semibold text-[#E5E7EB]"
                  >
                    {t.quote.fields.phone}
                  </label>
                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder={t.quote.fields.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className={`mt-2 w-full rounded-xl border bg-[#080A10] px-4 py-3 text-sm text-white placeholder-[#6B7280] font-mono-tech focus:outline-none ${
                      errors.phone
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-white/12 focus:border-[#1D63FF]'
                    }`}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="quote-email"
                    className="block text-xs font-semibold text-[#E5E7EB]"
                  >
                    {t.quote.fields.email}
                  </label>
                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder={t.quote.fields.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-2 w-full rounded-xl border bg-[#080A10] px-4 py-3 text-sm text-white placeholder-[#6B7280] focus:outline-none ${
                      errors.email
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-white/12 focus:border-[#1D63FF]'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Product Type Dropdown (exact PrintWell request.html categories) */}
                <div>
                  <label
                    htmlFor="quote-product-type"
                    className="block text-xs font-semibold text-[#E5E7EB]"
                  >
                    {t.quote.fields.productType}
                  </label>
                  <select
                    id="quote-product-type"
                    name="productType"
                    value={formData.productType}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        productType: e.target.value as QuoteProductTypeKey,
                      }))
                    }
                    className="mt-2 w-full rounded-xl border border-white/12 bg-[#080A10] px-4 py-3 text-sm text-white focus:border-[#1D63FF] focus:outline-none"
                  >
                    {PRODUCT_TYPE_KEYS.map((key) => (
                      <option key={key} value={key} className="bg-[#0B0E16] text-white">
                        {t.quote.productTypes[key]}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Print Run / Quantity */}
                <div>
                  <label
                    htmlFor="quote-quantity"
                    className="block text-xs font-semibold text-[#E5E7EB]"
                  >
                    {t.quote.fields.quantity}
                  </label>
                  <input
                    id="quote-quantity"
                    name="quantity"
                    type="text"
                    value={formData.quantity}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, quantity: e.target.value }))
                    }
                    placeholder={t.quote.fields.quantityPlaceholder}
                    className="mt-2 w-full rounded-xl border border-white/12 bg-[#080A10] px-4 py-3 text-sm text-white placeholder-[#6B7280] focus:border-[#1D63FF] focus:outline-none"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="quote-message"
                  className="block text-xs font-semibold text-[#E5E7EB]"
                >
                  {t.quote.fields.message}
                </label>
                <textarea
                  id="quote-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder={t.quote.fields.messagePlaceholder}
                  className="mt-2 w-full rounded-xl border border-white/12 bg-[#080A10] px-4 py-3 text-sm leading-relaxed text-white placeholder-[#6B7280] focus:border-[#1D63FF] focus:outline-none"
                />
              </div>

              {serverError && (
                <p role="alert" className="text-sm font-medium text-rose-400">
                  {serverError}
                </p>
              )}

              {/* Submit Bar */}
              <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
                <p className="text-xs text-[#9CA3AF]">{t.quote.responseGuarantee}</p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D63FF] px-7 py-3 text-sm font-bold text-white shadow-[0_0_28px_rgba(29,99,255,0.45)] transition-all duration-200 hover:bg-[#3B7BFF] disabled:opacity-65 sm:w-auto whitespace-nowrap cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>{t.quote.submittingButton}</span>
                    </>
                  ) : (
                    <>
                      <span>{t.quote.submitButton}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
