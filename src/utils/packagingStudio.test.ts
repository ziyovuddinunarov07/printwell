import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildHandoffFormValues,
  buildTelegramDeepLink,
  mapBoxTypeToQuoteProductType,
  normalizeQuantity,
  validateImageUpload,
  validateQuoteForm,
} from './packagingStudio';
import { TRANSLATIONS } from '../data/translations';
import type { PackagingConcept, QuoteFormData, StudioConfig } from '../types/printwell';

const sampleConcept: PackagingConcept = {
  id: 'edition-01',
  editionCode: 'Edition 01',
  editionTitle: 'Signature Prestige',
  tagline: 'Obsidian velvet & 24K foil',
  designRationale: 'Tailored magnetic enclosure.',
  dimensionsMm: '120 × 120 × 165 мм',
  boardWeight: 'Переплётный картон 2.0 мм + Soft-Touch 150 г/м²',
  finishingSpec: '24K Gold Foil + 3D Embossing',
  recommendedPrintRun: '1 000 шт',
  colorPalette: ['#07080C', '#D4AF37'],
  imagePrompt: 'Studio render prompt',
  imageUrl: 'data:image/jpeg;base64,abc',
};

const sampleConfig: StudioConfig = {
  boxType: 'magnetic_rigid',
  material: 'soft_touch',
  finishes: ['gold_foil', 'embossing_3d'],
  mood: 'minimal_status',
  brandName: 'Aroma Tashkent',
  quantity: '2 500 шт',
};

test('validateImageUpload accepts valid JPG/PNG/WEBP under 10MB and rejects invalid types/sizes', () => {
  assert.deepEqual(validateImageUpload({ type: 'image/png', size: 1024 * 500 }), { valid: true });
  assert.deepEqual(validateImageUpload({ type: 'image/webp', size: 2048 }), { valid: true });
  assert.deepEqual(validateImageUpload({ type: 'application/pdf', size: 1024 }), {
    valid: false,
    reason: 'INVALID_TYPE',
  });
  assert.deepEqual(validateImageUpload({ type: 'image/jpeg', size: 12 * 1024 * 1024 }), {
    valid: false,
    reason: 'TOO_LARGE',
  });
});

test('mapBoxTypeToQuoteProductType maps ribbon bags to paper_bags and boxes to carton_boxes', () => {
  assert.equal(mapBoxTypeToQuoteProductType('ribbon_bag'), 'paper_bags');
  assert.equal(mapBoxTypeToQuoteProductType('magnetic_rigid'), 'carton_boxes');
  assert.equal(mapBoxTypeToQuoteProductType('tuck_end'), 'carton_boxes');
  assert.equal(mapBoxTypeToQuoteProductType('slide_drawer'), 'carton_boxes');
});

test('buildHandoffFormValues populates productType, quantity, and localized technical message', () => {
  const ruResult = buildHandoffFormValues(sampleConcept, sampleConfig, 'ru');
  assert.equal(ruResult.productType, 'carton_boxes');
  assert.equal(ruResult.quantity, '2 500 шт');
  assert.match(ruResult.message, /Edition 01 — Signature Prestige/);
  assert.match(ruResult.message, /Aroma Tashkent/);
  assert.match(ruResult.message, /120 × 120 × 165 мм/);

  const bagConfig: StudioConfig = { ...sampleConfig, boxType: 'ribbon_bag', quantity: '' };
  const enResult = buildHandoffFormValues(sampleConcept, bagConfig, 'en');
  assert.equal(enResult.productType, 'paper_bags');
  assert.equal(enResult.quantity, '1 000 шт');
  assert.match(enResult.message, /Luxury Ribbon Gift Bag/);
});

test('validateQuoteForm blocks empty required fields and invalid email, passes valid inputs', () => {
  const emptyForm: QuoteFormData = {
    name: '',
    company: '',
    phone: '123',
    email: 'not-an-email',
    productType: 'carton_boxes',
    quantity: '',
    message: '',
  };
  const invalid = validateQuoteForm(emptyForm, 'ru');
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);

  const validForm: QuoteFormData = {
    name: 'Азиз Каримов',
    company: 'Aroma Tashkent',
    phone: '+998 90 903 55 52',
    email: 'aziz@aroma.uz',
    productType: 'premium_finishing',
    quantity: '1 000 шт',
    message: 'Need 24K foil sample',
  };
  const valid = validateQuoteForm(validForm, 'ru');
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('normalizeQuantity provides localized fallback when empty', () => {
  assert.equal(normalizeQuantity('', 'ru'), '1 000 шт');
  assert.equal(normalizeQuantity('', 'uz'), '1 000 dona');
  assert.equal(normalizeQuantity('', 'en'), '1,000 pcs');
  assert.equal(normalizeQuantity(' 5000 шт ', 'ru'), '5000 шт');
});

test('buildTelegramDeepLink encodes reference ID and contact summary safely', () => {
  const url = buildTelegramDeepLink(
    {
      name: 'Aziz',
      company: 'Elma',
      phone: '+998 90 903 55 52',
      email: '',
      productType: 'carton_boxes',
      quantity: '1000',
      message: '',
    },
    'PW-2026-4411',
    'en'
  );
  assert.ok(url.startsWith('https://t.me/printwell_uz?text='));
  assert.ok(url.includes('PW-2026-4411'));
  assert.ok(url.includes('Cardboard%20Boxes'));
});

test('all three languages (RU, UZ, EN) have complete parity across quote product types and presets', () => {
  const langs = ['ru', 'uz', 'en'] as const;
  for (const lang of langs) {
    const dict = TRANSLATIONS[lang];
    assert.equal(Object.keys(dict.quote.productTypes).length, 9);
    assert.equal(Object.keys(dict.studio.presets).length, 4);
    assert.equal(Object.keys(dict.studio.boxes).length, 4);
    assert.equal(Object.keys(dict.studio.materials).length, 4);
    assert.equal(Object.keys(dict.studio.finishes).length, 4);
    assert.equal(Object.keys(dict.studio.moods).length, 4);
    assert.equal(dict.about.pillars.length, 3);
  }
});
