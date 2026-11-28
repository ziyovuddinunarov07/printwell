import { TRANSLATIONS } from '../data/translations';
import type {
  BoxTypeId,
  Language,
  PackagingConcept,
  QuoteFormData,
  QuoteProductTypeKey,
  QuoteValidationErrors,
  StudioConfig,
} from '../types/printwell';

export const ALLOWED_UPLOAD_MIMES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export function validateImageUpload(file: { type: string; size: number }): {
  valid: boolean;
  reason?: 'INVALID_TYPE' | 'TOO_LARGE';
} {
  if (!ALLOWED_UPLOAD_MIMES.includes(file.type as (typeof ALLOWED_UPLOAD_MIMES)[number])) {
    return { valid: false, reason: 'INVALID_TYPE' };
  }
  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    return { valid: false, reason: 'TOO_LARGE' };
  }
  return { valid: true };
}

export function mapBoxTypeToQuoteProductType(boxType: BoxTypeId): QuoteProductTypeKey {
  if (boxType === 'ribbon_bag') {
    return 'paper_bags';
  }
  return 'carton_boxes';
}

export function normalizeQuantity(raw: string, lang: Language): string {
  const trimmed = raw.trim();
  if (!trimmed) {
    if (lang === 'en') return '1,000 pcs';
    if (lang === 'uz') return '1 000 dona';
    return '1 000 шт';
  }
  return trimmed;
}

export function buildHandoffFormValues(
  concept: PackagingConcept,
  config: StudioConfig,
  lang: Language
): Pick<QuoteFormData, 'productType' | 'quantity' | 'message'> {
  const t = TRANSLATIONS[lang];
  const productType = mapBoxTypeToQuoteProductType(config.boxType);
  const boxName = t.studio.boxes[config.boxType].name;
  const materialName = t.studio.materials[config.material].name;
  const finishNames = config.finishes.map((f) => t.studio.finishes[f].name).join(', ');
  const moodName = t.studio.moods[config.mood].name;
  const quantity = normalizeQuantity(config.quantity || concept.recommendedPrintRun, lang);

  const lines: string[] = [
    `${t.quote.attachedPrefix} ${concept.editionCode} — ${concept.editionTitle}`,
    config.brandName.trim() ? `${t.studio.brandNameLabel.split(' (')[0]}: ${config.brandName.trim()}` : '',
    `${t.studio.specLabels.box}: ${boxName}`,
    `${t.studio.specLabels.material}: ${materialName}`,
    `${t.studio.specLabels.finishes}: ${finishNames || '—'}`,
    `${t.studio.specLabels.dimensions}: ${concept.dimensionsMm}`,
    `${t.studio.specLabels.boardWeight}: ${concept.boardWeight}`,
    `${t.studio.moodLabel}: ${moodName}`,
  ].filter(Boolean);

  return {
    productType,
    quantity,
    message: lines.join('\n'),
  };
}

export function validateQuoteForm(
  data: QuoteFormData,
  lang: Language
): { isValid: boolean; errors: QuoteValidationErrors } {
  const v = TRANSLATIONS[lang].quote.validation;
  const errors: QuoteValidationErrors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = v.nameRequired;
  }

  const digitsOnly = (data.phone || '').replace(/\D/g, '');
  if (digitsOnly.length < 9) {
    errors.phone = v.phoneRequired;
  }

  if (data.email && data.email.trim().length > 0) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email.trim())) {
      errors.email = v.emailInvalid;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildTelegramDeepLink(
  data: QuoteFormData,
  referenceId: string,
  lang: Language
): string {
  const t = TRANSLATIONS[lang];
  const productLabel = t.quote.productTypes[data.productType];
  const summary = [
    `PrintWell (${referenceId})`,
    `${data.name.trim()}${data.company.trim() ? ` · ${data.company.trim()}` : ''}`,
    `${productLabel} · ${data.quantity || '—'}`,
    data.phone.trim(),
  ].join('\n');

  return `https://t.me/printwell_uz?text=${encodeURIComponent(summary)}`;
}
