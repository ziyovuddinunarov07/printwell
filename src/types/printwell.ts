export type Language = 'ru' | 'uz' | 'en';

export type BoxTypeId = 'magnetic_rigid' | 'tuck_end' | 'slide_drawer' | 'ribbon_bag';

export type MaterialTypeId = 'soft_touch' | 'coated_350' | 'micro_corrugated' | 'eco_kraft';

export type FinishTypeId = 'gold_foil' | 'silver_foil' | 'embossing_3d' | 'spot_uv';

export type StyleMoodId = 'minimal_status' | 'bold_modern' | 'eastern_luxury' | 'eco_premium';

export type SamplePresetId = 'perfume' | 'chocolate' | 'coffee' | 'watch';

export type QuoteProductTypeKey =
  | 'carton_boxes'
  | 'paper_bags'
  | 'tags_labels'
  | 'notebooks_folders'
  | 'catalogs_brochures'
  | 'business_cards'
  | 'branded_merch'
  | 'premium_finishing'
  | 'other';

export interface StudioConfig {
  boxType: BoxTypeId;
  material: MaterialTypeId;
  finishes: FinishTypeId[];
  mood: StyleMoodId;
  brandName: string;
  quantity: string;
}

export interface PackagingConcept {
  id: string;
  editionCode: string;
  editionTitle: string;
  tagline: string;
  designRationale: string;
  dimensionsMm: string;
  boardWeight: string;
  finishingSpec: string;
  recommendedPrintRun: string;
  colorPalette: string[];
  imagePrompt: string;
  imageUrl: string | null;
  renderModel?: string;
  renderError?: string;
}

export interface StudioGenerationResult {
  productCategory: string;
  detectedColors: string[];
  geometryNotes: string;
  concepts: PackagingConcept[];
}

export interface SelectedDesignHandoff {
  concept: PackagingConcept;
  config: StudioConfig;
}

export interface QuoteFormData {
  name: string;
  company: string;
  phone: string;
  email: string;
  productType: QuoteProductTypeKey;
  quantity: string;
  message: string;
}

export interface QuoteValidationErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export interface QuoteSubmissionResponse {
  ok: boolean;
  referenceId: string;
  receivedAt: string;
}
