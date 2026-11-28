import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Download,
  Loader2,
  Maximize2,
  RefreshCw,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import type {
  BoxTypeId,
  FinishTypeId,
  Language,
  MaterialTypeId,
  PackagingConcept,
  SamplePresetId,
  SelectedDesignHandoff,
  StudioConfig,
  StudioGenerationResult,
  StyleMoodId,
} from '../types/printwell';
import { TRANSLATIONS } from '../data/translations';
import { BoxDiagram } from './BoxDiagrams';
import { renderSampleProductImage } from '../utils/sampleProductCanvas';
import { validateImageUpload } from '../utils/packagingStudio';

interface AiPackagingStudioProps {
  language: Language;
  onOrderDesign: (handoff: SelectedDesignHandoff) => void;
}

const PRESET_IDS: SamplePresetId[] = ['perfume', 'chocolate', 'coffee', 'watch'];
const BOX_IDS: BoxTypeId[] = ['magnetic_rigid', 'tuck_end', 'slide_drawer', 'ribbon_bag'];
const MATERIAL_IDS: MaterialTypeId[] = ['soft_touch', 'coated_350', 'micro_corrugated', 'eco_kraft'];
const FINISH_IDS: FinishTypeId[] = ['gold_foil', 'silver_foil', 'embossing_3d', 'spot_uv'];
const MOOD_IDS: StyleMoodId[] = ['minimal_status', 'bold_modern', 'eastern_luxury', 'eco_premium'];

const MATERIAL_SWATCH_STYLES: Record<MaterialTypeId, string> = {
  soft_touch: 'bg-gradient-to-br from-[#232734] via-[#11141E] to-[#06070B] ring-1 ring-white/25',
  coated_350: 'bg-gradient-to-br from-[#FFFFFF] via-[#E5E9F0] to-[#B6C0D2] ring-1 ring-white/40',
  micro_corrugated:
    'bg-[repeating-linear-gradient(90deg,#5C4834,#5C4834_3px,#3E2F21_3px,#3E2F21_6px)] ring-1 ring-[#A6845B]/45',
  eco_kraft: 'bg-gradient-to-br from-[#A6845B] via-[#876744] to-[#5D442B] ring-1 ring-[#D4AF37]/30',
};

export function AiPackagingStudio({ language, onOrderDesign }: AiPackagingStudioProps) {
  const t = TRANSLATIONS[language];
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const [presetPreviews, setPresetPreviews] = useState<Partial<Record<SamplePresetId, string>>>({});
  const [selectedPreset, setSelectedPreset] = useState<SamplePresetId | null>(null);
  const [productImageUrl, setProductImageUrl] = useState<string | null>(null);
  const [productMimeType, setProductMimeType] = useState<string>('image/png');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [config, setConfig] = useState<StudioConfig>({
    boxType: 'magnetic_rigid',
    material: 'soft_touch',
    finishes: ['gold_foil', 'embossing_3d'],
    mood: 'minimal_status',
    brandName: '',
    quantity: '',
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [progressStage, setProgressStage] = useState(0);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [result, setResult] = useState<StudioGenerationResult | null>(null);
  const [lightboxConcept, setLightboxConcept] = useState<PackagingConcept | null>(null);

  // Render crisp studio canvas thumbnails for the 4 clickable sample presets on mount
  useEffect(() => {
    const generated: Partial<Record<SamplePresetId, string>> = {};
    for (const id of PRESET_IDS) {
      generated[id] = renderSampleProductImage(id);
    }
    setPresetPreviews(generated);
  }, []);

  // Advance studio progress stepper smoothly during live Gemini generation
  useEffect(() => {
    if (!isGenerating) {
      setProgressStage(0);
      return;
    }
    setProgressStage(0);
    const t1 = window.setTimeout(() => setProgressStage(1), 2400);
    const t2 = window.setTimeout(() => setProgressStage(2), 5400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isGenerating]);

  // Close Lightbox on Escape
  useEffect(() => {
    if (!lightboxConcept) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxConcept(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxConcept]);

  const handleFileSelected = (file: File | undefined) => {
    if (!file) return;
    const check = validateImageUpload({ type: file.type, size: file.size });
    if (!check.valid) {
      setUploadError(
        check.reason === 'TOO_LARGE'
          ? 'Max file size is 10 MB (JPG, PNG, WEBP).'
          : 'Supported formats: JPG, PNG, WEBP.'
      );
      return;
    }
    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProductImageUrl(reader.result);
        setProductMimeType(file.type);
        setSelectedPreset(null);
        setGenerationError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFileSelected(e.target.files?.[0]);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelected(e.dataTransfer.files?.[0]);
  };

  const handleSelectPreset = (presetId: SamplePresetId) => {
    const dataUrl = presetPreviews[presetId] || renderSampleProductImage(presetId);
    setSelectedPreset(presetId);
    setProductImageUrl(dataUrl);
    setProductMimeType('image/png');
    setUploadError(null);
    setGenerationError(null);
    setConfig((prev) => ({
      ...prev,
      brandName: prev.brandName.trim() ? prev.brandName : t.studio.presets[presetId].defaultBrand,
    }));
  };

  const toggleFinish = (finishId: FinishTypeId) => {
    setConfig((prev) => {
      const exists = prev.finishes.includes(finishId);
      if (exists && prev.finishes.length === 1) {
        return prev;
      }
      return {
        ...prev,
        finishes: exists
          ? prev.finishes.filter((f) => f !== finishId)
          : [...prev.finishes, finishId],
      };
    });
  };

  const handleGenerate = async () => {
    if (!productImageUrl) {
      setGenerationError(t.studio.missingImageError);
      return;
    }

    setGenerationError(null);
    setIsGenerating(true);

    try {
      const response = await fetch('/api/studio/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: productImageUrl,
          mimeType: productMimeType,
          boxType: config.boxType,
          material: config.material,
          finishes: config.finishes,
          mood: config.mood,
          brandName: config.brandName,
          quantity: config.quantity,
          language,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.message || t.studio.errorTitle);
      }

      setResult(payload as StudioGenerationResult);
      window.setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    } catch (error) {
      setGenerationError(
        error instanceof Error ? error.message : t.studio.errorTitle
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadConcept = (concept: PackagingConcept) => {
    if (!concept.imageUrl) return;
    const link = document.createElement('a');
    link.href = concept.imageUrl;
    const safeTitle = concept.editionCode.toLowerCase().replace(/\s+/g, '-');
    link.download = `printwell-${safeTitle}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="ai-studio"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.08] bg-[#07080C] py-20 lg:py-24"
    >
      {/* Subtle Studio Ambient Lighting */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/4 top-12 h-[420px] w-[420px] rounded-full bg-[#1D63FF]/10 blur-[140px]" />
        <div className="absolute right-1/4 top-40 h-[400px] w-[400px] rounded-full bg-[#D4AF37]/8 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Studio Header */}
        <div className="max-w-3xl">
          <p className="font-mono-tech text-xs font-semibold tracking-[0.18em] text-[#D4AF37]">
            {t.studio.kicker}
          </p>
          <h2 className="mt-3 text-[clamp(1.85rem,3.3vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white [text-wrap:balance]">
            {t.studio.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
            {t.studio.subtitle}
          </p>
        </div>

        {/* Main Studio Workspace Container */}
        <div className="mt-12 rounded-3xl border border-white/10 bg-[#10131C]/80 p-5 backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* STEP 1: PRODUCT INPUT & 1-CLICK SAMPLES */}
            <div className="lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold tracking-[-0.02em] text-white">
                  {t.studio.step1Title}
                </h3>
                <span className="font-mono-tech text-xs text-[#D4AF37]">01 / 03</span>
              </div>
              <p className="mt-1.5 text-sm text-[#9CA3AF]">{t.studio.step1Hint}</p>

              {/* Drag-and-Drop Photo Uploader */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`mt-5 overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isDragging
                    ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                    : productImageUrl
                    ? 'border-[#D4AF37]/40 bg-[#0A0D14]'
                    : 'border-dashed border-white/20 bg-[#0A0D14]/80 hover:border-white/35'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="hidden"
                />

                {productImageUrl ? (
                  <div className="relative aspect-[4/3] w-full">
                    <img
                      src={productImageUrl}
                      alt={
                        selectedPreset
                          ? t.studio.presets[selectedPreset].name
                          : 'Selected product preview'
                      }
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-[#07080C]/95 via-[#07080C]/70 to-transparent p-4">
                      <span className="truncate text-xs font-semibold text-[#F3E5AB]">
                        {selectedPreset
                          ? `${t.studio.presets[selectedPreset].name} · ${t.studio.presets[selectedPreset].category}`
                          : 'Product Photo Ready'}
                      </span>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="rounded-lg border border-white/20 bg-[#10131C]/90 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#D4AF37] whitespace-nowrap cursor-pointer"
                      >
                        {t.studio.uploadChange}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex aspect-[4/3] w-full flex-col items-center justify-center p-6 text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63FF]"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-[#D4AF37]">
                      <UploadCloud className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="mt-4 text-sm font-semibold text-white">
                      {t.studio.uploadTitle}
                    </span>
                    <span className="mt-1.5 text-xs text-[#9CA3AF]">
                      {t.studio.uploadSubtitle}
                    </span>
                  </button>
                )}
              </div>

              {uploadError && (
                <p role="alert" className="mt-2.5 text-xs font-medium text-rose-400">
                  {uploadError}
                </p>
              )}

              {/* 1-Click Sample Product Preset Chips */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9CA3AF]">
                  {t.studio.sampleHeading}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {PRESET_IDS.map((presetId) => {
                    const preset = t.studio.presets[presetId];
                    const active = selectedPreset === presetId;
                    const thumb = presetPreviews[presetId];
                    return (
                      <button
                        key={presetId}
                        type="button"
                        onClick={() => handleSelectPreset(presetId)}
                        aria-pressed={active}
                        className={`group flex items-center gap-3 rounded-xl border p-2.5 text-left transition-all duration-150 cursor-pointer ${
                          active
                            ? 'border-[#D4AF37] bg-[#D4AF37]/12 shadow-[0_0_24px_rgba(212,175,55,0.16)]'
                            : 'border-white/10 bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.05]'
                        }`}
                      >
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#07080C]">
                          {thumb ? (
                            <img
                              src={thumb}
                              alt={preset.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="h-full w-full bg-[#151926]" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold text-white">
                            {preset.name}
                          </div>
                          <div className="truncate text-[11px] text-[#9CA3AF]">
                            {preset.category}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Brand Name & Planned Quantity */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="studio-brand-name"
                    className="block text-xs font-semibold text-[#D1D5DB]"
                  >
                    {t.studio.brandNameLabel}
                  </label>
                  <input
                    id="studio-brand-name"
                    type="text"
                    value={config.brandName}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, brandName: e.target.value }))
                    }
                    placeholder={t.studio.brandNamePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#080A10] px-3.5 py-2.5 text-sm text-white placeholder-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="studio-quantity"
                    className="block text-xs font-semibold text-[#D1D5DB]"
                  >
                    {t.studio.quantityLabel}
                  </label>
                  <input
                    id="studio-quantity"
                    type="text"
                    value={config.quantity}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, quantity: e.target.value }))
                    }
                    placeholder={t.studio.quantityPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#080A10] px-3.5 py-2.5 text-sm text-white placeholder-[#6B7280] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* STEP 2: VISUAL BOX & LUXURY FINISH CONFIGURATOR */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-white">
                    {t.studio.step2Title}
                  </h3>
                  <span className="font-mono-tech text-xs text-[#D4AF37]">02 / 03</span>
                </div>

                {/* Box Construction Visual Selector */}
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9CA3AF]">
                    {t.studio.boxTypeLabel}
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {BOX_IDS.map((boxId) => {
                      const item = t.studio.boxes[boxId];
                      const active = config.boxType === boxId;
                      return (
                        <button
                          key={boxId}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, boxType: boxId }))}
                          aria-pressed={active}
                          className={`flex items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all duration-150 cursor-pointer ${
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37]/10 shadow-[0_0_24px_rgba(212,175,55,0.14)]'
                              : 'border-white/10 bg-[#0A0D14]/75 hover:border-white/25'
                          }`}
                        >
                          <div className="shrink-0">
                            <BoxDiagram type={boxId} active={active} />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-white leading-snug">
                                {item.name}
                              </span>
                            </div>
                            <div className="mt-0.5 text-[11px] font-semibold text-[#D4AF37]">
                              {item.tier}
                            </div>
                            <p className="mt-1 text-[11px] leading-snug text-[#9CA3AF]">
                              {item.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Material & Texture Swatches */}
                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9CA3AF]">
                    {t.studio.materialLabel}
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {MATERIAL_IDS.map((matId) => {
                      const mat = t.studio.materials[matId];
                      const active = config.material === matId;
                      return (
                        <button
                          key={matId}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, material: matId }))}
                          aria-pressed={active}
                          className={`flex flex-col items-start gap-2.5 rounded-xl border p-3 text-left transition-all duration-150 cursor-pointer ${
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                              : 'border-white/10 bg-[#0A0D14]/75 hover:border-white/25'
                          }`}
                        >
                          <span
                            className={`h-8 w-8 rounded-full shadow-inner ${MATERIAL_SWATCH_STYLES[matId]}`}
                            aria-hidden="true"
                          />
                          <div>
                            <div className="text-xs font-bold leading-snug text-white">
                              {mat.name}
                            </div>
                            <div className="mt-0.5 text-[11px] leading-tight text-[#9CA3AF]">
                              {mat.spec}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* PrintWell Signature Finishes (Multi-Select Metallic Shimmer Pills) */}
                <div className="mt-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9CA3AF]">
                      {t.studio.finishesLabel}
                    </p>
                    <span className="text-[11px] text-[#7B8498]">{t.studio.finishesHint}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {FINISH_IDS.map((finishId) => {
                      const fin = t.studio.finishes[finishId];
                      const active = config.finishes.includes(finishId);
                      return (
                        <button
                          key={finishId}
                          type="button"
                          onClick={() => toggleFinish(finishId)}
                          aria-pressed={active}
                          className={`pw-gold-shimmer inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                            active
                              ? 'border-[#D4AF37] bg-gradient-to-r from-[#D4AF37]/25 via-[#F3E5AB]/15 to-[#D4AF37]/15 text-[#F3E5AB] shadow-[0_0_20px_rgba(212,175,55,0.18)]'
                              : 'border-white/12 bg-white/[0.03] text-[#D1D5DB] hover:border-white/30 hover:text-white'
                          }`}
                        >
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                              active
                                ? 'border-[#F3E5AB] bg-[#D4AF37] text-[#07080C]'
                                : 'border-white/25'
                            }`}
                            aria-hidden="true"
                          >
                            {active && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                          </span>
                          <span>{fin.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Design Style Mood */}
                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9CA3AF]">
                    {t.studio.moodLabel}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {MOOD_IDS.map((moodId) => {
                      const mood = t.studio.moods[moodId];
                      const active = config.mood === moodId;
                      return (
                        <button
                          key={moodId}
                          type="button"
                          onClick={() => setConfig((prev) => ({ ...prev, mood: moodId }))}
                          aria-pressed={active}
                          className={`rounded-xl border px-3.5 py-3 text-left transition-all duration-150 cursor-pointer ${
                            active
                              ? 'border-[#1D63FF] bg-[#1D63FF]/15 text-white shadow-[0_0_22px_rgba(29,99,255,0.2)]'
                              : 'border-white/10 bg-[#0A0D14]/75 text-[#D1D5DB] hover:border-white/25'
                          }`}
                        >
                          <div className="text-xs font-bold text-white">{mood.name}</div>
                          <div className="mt-0.5 text-[11px] text-[#9CA3AF]">{mood.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Generate Primary Glowing CTA */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="pw-gold-shimmer flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#1D63FF] via-[#2872FF] to-[#1D63FF] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_36px_rgba(29,99,255,0.45)] transition-all duration-200 hover:shadow-[0_16px_44px_rgba(59,123,255,0.6)] disabled:cursor-not-allowed disabled:opacity-65 cursor-pointer sm:text-[15px]"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                      <span>{t.studio.generatingButton}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5 text-[#F3E5AB]" aria-hidden="true" />
                      <span>{t.studio.generateButton}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Animated Progress Stepper while Generating */}
          {isGenerating && (
            <div
              role="status"
              aria-live="polite"
              className="mt-10 rounded-2xl border border-[#D4AF37]/30 bg-[#0A0D14]/90 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {t.studio.progressSteps.map((stepText, idx) => {
                  const completed = progressStage > idx;
                  const active = progressStage === idx;
                  return (
                    <div
                      key={stepText}
                      className={`flex items-center gap-3 rounded-xl border p-4 transition-all duration-300 ${
                        active
                          ? 'border-[#D4AF37]/60 bg-[#D4AF37]/10 text-white'
                          : completed
                          ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                          : 'border-white/10 bg-white/[0.02] text-[#7B8498]'
                      }`}
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current">
                        {completed ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : active ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        ) : (
                          <span className="font-mono-tech text-[11px]">{idx + 1}</span>
                        )}
                      </span>
                      <span className="text-xs font-semibold leading-snug sm:text-[13px]">
                        {stepText}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Clean Error State with Retry */}
          {generationError && !isGenerating && (
            <div
              role="alert"
              className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-rose-500/35 bg-rose-950/25 p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-white">{t.studio.errorTitle}</p>
                  <p className="mt-1 text-xs leading-relaxed text-rose-200/90">
                    {generationError}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleGenerate}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.studio.retryButton}</span>
              </button>
            </div>
          )}

          {/* STEP 3: STUDIO RESULTS GALLERY */}
          {result && !isGenerating && (
            <div ref={resultsRef} className="mt-12 border-t border-white/10 pt-10">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-extrabold tracking-[-0.02em] text-white sm:text-2xl">
                      {t.studio.step3Title}
                    </h3>
                    <span className="font-mono-tech text-xs text-[#D4AF37]">03 / 03</span>
                  </div>
                  <p className="mt-2 text-sm text-[#9CA3AF]">
                    <span className="font-semibold text-white">{t.studio.detectedLabel}:</span>{' '}
                    {result.productCategory}
                    <span aria-hidden="true"> · </span>
                    <span className="font-semibold text-white">{t.studio.geometryLabel}:</span>{' '}
                    {result.geometryNotes}
                  </p>
                </div>

                {result.detectedColors?.length > 0 && (
                  <div className="flex items-center gap-2">
                    {result.detectedColors.slice(0, 5).map((color, idx) => (
                      <span
                        key={`${color}-${idx}`}
                        title={color}
                        className="h-5 w-5 rounded-full border border-white/20"
                        style={{
                          backgroundColor: color.startsWith('#') ? color : '#D4AF37',
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* 3-Column Luxury Concept Gallery */}
              <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {result.concepts.map((concept) => (
                  <article
                    key={concept.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0A0D14] transition-all duration-200 hover:border-[#D4AF37]/50"
                  >
                    {/* Full-bleed Studio Render */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#06070B]">
                      {concept.imageUrl ? (
                        <img
                          src={concept.imageUrl}
                          alt={`${concept.editionCode}: ${concept.editionTitle}`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-xs text-[#9CA3AF]">
                          <span>{concept.renderError || 'Render unavailable'}</span>
                        </div>
                      )}

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A0D14] to-transparent" />

                      {/* Edition Label */}
                      <div className="absolute left-3.5 top-3.5 rounded-md border border-[#D4AF37]/45 bg-[#07080C]/85 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#F3E5AB] backdrop-blur-md">
                        {concept.editionCode}
                      </div>

                      {/* Lightbox & Download Action Bar */}
                      {concept.imageUrl && (
                        <div className="absolute right-3 top-3 flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setLightboxConcept(concept)}
                            aria-label={`${t.studio.enlargeButton} ${concept.editionCode}`}
                            title={t.studio.enlargeButton}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#07080C]/80 text-white backdrop-blur-md transition-colors hover:border-[#D4AF37] hover:text-[#F3E5AB] cursor-pointer"
                          >
                            <Maximize2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDownloadConcept(concept)}
                            aria-label={`${t.studio.downloadButton} ${concept.editionCode}`}
                            title={t.studio.downloadButton}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#07080C]/80 text-white backdrop-blur-md transition-colors hover:border-[#2589FF] hover:text-[#60A5FA] cursor-pointer"
                          >
                            <Download className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Technical PrintWell Spec Summary */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h4 className="text-lg font-bold tracking-[-0.02em] text-white">
                          {concept.editionTitle}
                        </h4>
                        <p className="mt-1 text-xs font-medium text-[#D4AF37]">
                          {concept.tagline}
                        </p>
                        <p className="mt-2.5 text-xs leading-relaxed text-[#9CA3AF]">
                          {concept.designRationale}
                        </p>

                        <dl className="mt-4 space-y-2 border-t border-white/[0.08] pt-4 text-xs">
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#7B8498]">{t.studio.specLabels.box}</dt>
                            <dd className="text-right font-medium text-white">
                              {t.studio.boxes[config.boxType].name}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#7B8498]">{t.studio.specLabels.dimensions}</dt>
                            <dd className="text-right font-mono-tech text-[#E5E7EB]">
                              {concept.dimensionsMm}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#7B8498]">{t.studio.specLabels.boardWeight}</dt>
                            <dd className="text-right text-[#E5E7EB]">{concept.boardWeight}</dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#7B8498]">{t.studio.specLabels.finishes}</dt>
                            <dd className="text-right text-[#F3E5AB]">{concept.finishingSpec}</dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#7B8498]">{t.studio.specLabels.printRun}</dt>
                            <dd className="text-right font-mono-tech text-white">
                              {concept.recommendedPrintRun}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      {/* 1-Click Quote Handoff Button */}
                      <button
                        type="button"
                        onClick={() => onOrderDesign({ concept, config })}
                        className="mt-6 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D63FF] px-4 py-2.5 text-xs font-bold text-white shadow-[0_0_24px_rgba(29,99,255,0.35)] transition-all duration-200 hover:bg-[#3B7BFF] cursor-pointer sm:text-[13px]"
                      >
                        <span>{t.studio.orderDesignButton}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxConcept && lightboxConcept.imageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxConcept.editionCode} ${lightboxConcept.editionTitle}`}
          onClick={() => setLightboxConcept(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#0C0F17] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <span className="font-mono-tech text-xs text-[#D4AF37]">
                  {lightboxConcept.editionCode}
                </span>
                <h4 className="text-base font-bold text-white">
                  {lightboxConcept.editionTitle}
                </h4>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadConcept(lightboxConcept)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:border-[#D4AF37] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.studio.downloadButton}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxConcept(null)}
                  aria-label={t.studio.lightboxClose}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/15 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="max-h-[72vh] overflow-hidden bg-black">
              <img
                src={lightboxConcept.imageUrl}
                alt={lightboxConcept.editionTitle}
                className="mx-auto max-h-[72vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs text-[#9CA3AF]">
                {lightboxConcept.dimensionsMm} · {lightboxConcept.boardWeight} ·{' '}
                {lightboxConcept.finishingSpec}
              </p>
              <button
                type="button"
                onClick={() => {
                  const selected = lightboxConcept;
                  setLightboxConcept(null);
                  onOrderDesign({ concept: selected, config });
                }}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#1D63FF] px-4 py-2 text-xs font-bold text-white hover:bg-[#3B7BFF] whitespace-nowrap cursor-pointer"
              >
                <span>{t.studio.orderDesignButton}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
