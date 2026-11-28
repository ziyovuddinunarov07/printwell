import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error;
      const status =
        typeof error === 'object' && error !== null && 'status' in error
          ? Number((error as { status?: number }).status)
          : 0;
      if (status === 400 || status === 401 || status === 403 || status === 404) {
        throw error;
      }
      if (attempt < maxRetries) {
        const delayMs = 700 * Math.pow(2, attempt);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }
  throw lastError;
}

interface StudioGenerateRequest {
  imageBase64: string;
  mimeType: string;
  boxType: string;
  material: string;
  finishes: string[];
  mood: string;
  brandName?: string;
  quantity?: string;
  language?: 'ru' | 'uz' | 'en';
}

interface RawConcept {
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
}

interface AnalysisResult {
  productCategory: string;
  detectedColors: string[];
  geometryNotes: string;
  concepts: RawConcept[];
}

const BOX_DESCRIPTIONS: Record<string, string> = {
  magnetic_rigid: 'luxury magnetic-closure rigid gift box (шкатулка на магнитах) with thick 2.0mm wrapped board and precision EVA velvet insert',
  tuck_end: 'classic folding tuck-end retail carton (классическая складная коробка) with razor-sharp creased edges and tailored window or embossed front panel',
  slide_drawer: 'boutique sliding matchbox-style rigid drawer box (коробка-пенал выдвижная) with woven satin pull ribbon and inner protective sleeve',
  ribbon_bag: 'luxury architectural boutique gift bag (премиум-пакет с лентами) with reinforced turnover top, matte laminated stock, and grosgrain ribbon handles',
};

const MATERIAL_DESCRIPTIONS: Record<string, string> = {
  soft_touch: 'velvet matte Soft-Touch laminated designer paper (obsidian black or ivory)',
  coated_350: '350gsm high-density smooth coated art cardboard with crisp color fidelity',
  micro_corrugated: 'durable E-flute micro-corrugated board with precision litho-laminated outer liner',
  eco_kraft: 'textured tactile artisan eco-kraft paperboard with visible organic fibers',
};

const FINISH_DESCRIPTIONS: Record<string, string> = {
  gold_foil: '24K brushed champagne gold hot-foil stamping',
  silver_foil: 'mirror silver & subtle holographic hot-foil stamping',
  embossing_3d: 'deep multi-level 3D sculpted blind embossing (конгревное тиснение)',
  spot_uv: 'high-gloss raised Spot UV varnish contrast on matte paper',
};

const MOOD_DESCRIPTIONS: Record<string, string> = {
  minimal_status: 'Architectural Minimalism & High Status — clean negative space, Swiss typography, restrained metallic accents',
  bold_modern: 'Bold Contemporary Flagship — high-contrast geometric blocking, modern European fashion-house energy',
  eastern_luxury: 'Modern Silk Road / Eastern Luxury — subtle refined geometric ornamental filigree, rich obsidian and champagne gold',
  eco_premium: 'Artisan Eco-Premium — tactile organic paper textures, understated blind debossing, quiet craftsmanship',
};

const LANGUAGE_INSTRUCTIONS: Record<'ru' | 'uz' | 'en', string> = {
  ru: 'Write all user-facing fields (productCategory, geometryNotes, editionTitle, tagline, designRationale, dimensionsMm, boardWeight, finishingSpec, recommendedPrintRun) in polished, executive Russian suitable for a luxury packaging house in Tashkent. Keep imagePrompt strictly in detailed photographic English.',
  uz: 'Write all user-facing fields (productCategory, geometryNotes, editionTitle, tagline, designRationale, dimensionsMm, boardWeight, finishingSpec, recommendedPrintRun) in polished, executive Uzbek (Latin script). Keep imagePrompt strictly in detailed photographic English.',
  en: 'Write all user-facing fields in polished, executive English suitable for a luxury European-grade packaging house. Keep imagePrompt in detailed photographic English.',
};

async function generateStudioRender(
  ai: GoogleGenAI,
  imagePrompt: string,
  productImageBase64: string,
  productMimeType: string
): Promise<{ dataUrl: string; modelUsed: string }> {
  const fullStudioPrompt =
    `Commercial luxury studio product photography, 8K editorial advertising quality. ${imagePrompt} ` +
    `Shot on Hasselblad medium-format camera, 85mm lens, shallow depth of field, positioned on a dark sculpted basalt stone and charcoal velvet studio pedestal, ` +
    `dramatic directional key light catching realistic metallic specular highlights on the hot-foil stamping and sculpted 3D embossed lettering, ` +
    `subtle deep royal blue rim light on the shadow edge, clean dark obsidian background, razor-sharp crisp packaging folds, ultra-photorealistic.`;

  // Primary path: imagen-3.0-generate-002 (per specification)
  try {
    const imagenRes = await withRetry(async () => {
      return await ai.models.generateImages({
        model: 'imagen-3.0-generate-002',
        prompt: fullStudioPrompt,
        config: {
          numberOfImages: 1,
          aspectRatio: '4:3',
          outputMimeType: 'image/jpeg',
        },
      });
    }, 1);

    const bytes = imagenRes.generatedImages?.[0]?.image?.imageBytes;
    if (bytes) {
      return {
        dataUrl: `data:image/jpeg;base64,${bytes}`,
        modelUsed: 'imagen-3.0-generate-002',
      };
    }
  } catch (imagenError) {
    console.warn(
      '[PrintWell Studio] imagen-3.0-generate-002 fallback triggered:',
      imagenError instanceof Error ? imagenError.message : String(imagenError)
    );
  }

  // Automatic fallback: gemini-2.5-flash-image (multimodal: preserves the customer's exact product)
  const fallbackRes = await withRetry(async () => {
    return await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: productMimeType,
              data: productImageBase64,
            },
          },
          {
            text:
              `Using the EXACT product shown in the reference image (preserve its shape, material, colors, and silhouette accurately), ` +
              `create a photorealistic luxury commercial studio photograph showing this exact product positioned elegantly beside and partially framed by its custom-crafted packaging box. ` +
              fullStudioPrompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: '4:3',
        },
      },
    });
  }, 1);

  const parts = fallbackRes.candidates?.[0]?.content?.parts ?? [];
  for (const part of parts) {
    if (part.inlineData?.data) {
      const mime = part.inlineData.mimeType ?? 'image/png';
      return {
        dataUrl: `data:${mime};base64,${part.inlineData.data}`,
        modelUsed: 'gemini-2.5-flash-image',
      };
    }
  }

  throw new Error('IMAGE_GENERATION_EMPTY');
}

interface StoredQuote {
  referenceId: string;
  receivedAt: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  productType: string;
  quantity: string;
  message: string;
  attachedDesignTitle?: string;
}

const recentQuotes: StoredQuote[] = [];

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'PrintWell Studio API',
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  app.post('/api/studio/generate', async (req: Request, res: Response) => {
    try {
      const body = req.body as StudioGenerateRequest;
      if (!body?.imageBase64 || !body?.mimeType) {
        return res.status(400).json({
          error: 'MISSING_IMAGE',
          message: 'Please upload a product photo or choose a sample preset first.',
        });
      }

      const allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!allowedMimes.includes(body.mimeType)) {
        return res.status(400).json({
          error: 'INVALID_MIME',
          message: 'Supported formats: JPG, PNG, WEBP.',
        });
      }

      const ai = getGeminiClient();
      const lang: 'ru' | 'uz' | 'en' =
        body.language === 'uz' || body.language === 'en' ? body.language : 'ru';
      const boxDesc = BOX_DESCRIPTIONS[body.boxType] ?? BOX_DESCRIPTIONS.magnetic_rigid;
      const matDesc = MATERIAL_DESCRIPTIONS[body.material] ?? MATERIAL_DESCRIPTIONS.soft_touch;
      const finishList =
        Array.isArray(body.finishes) && body.finishes.length > 0
          ? body.finishes.map((f) => FINISH_DESCRIPTIONS[f] ?? f).join(', ')
          : FINISH_DESCRIPTIONS.gold_foil;
      const moodDesc = MOOD_DESCRIPTIONS[body.mood] ?? MOOD_DESCRIPTIONS.minimal_status;
      const brandLabel = body.brandName?.trim() || 'Atelier Reserve';
      const qtyLabel = body.quantity?.trim() || '1 000 шт';

      const cleanBase64 = body.imageBase64.includes(',')
        ? body.imageBase64.split(',')[1]
        : body.imageBase64;

      const analysisPrompt = `You are the Chief Structural Packaging Engineer and Luxury Creative Director at PrintWell (Tashkent's flagship full-cycle printing & packaging house since 2005).
Analyze the attached product image carefully: identify its exact product category, proportions/geometry, dominant material tones, and visual palette.

Client packaging configuration:
- Brand Name to print/foil on packaging: "${brandLabel}"
- Box Construction: ${boxDesc}
- Material & Stock: ${matDesc}
- Signature Post-Press Finishes: ${finishList}
- Design Style Mood: ${moodDesc}
- Target Print Run: ${qtyLabel}

Design EXACTLY 3 distinct, museum-grade luxury packaging editions for this exact product:
1. Edition 01: Signature Prestige (Hero flagship expression with bold metallic craftsmanship)
2. Edition 02: Architectural Minimal (Ultra-refined Swiss-grid luxury with sculptural negative space and tactile debossing)
3. Edition 03: Limited Reserve (Collector's limited edition with dramatic dual-tone contrast and bespoke inner presentation)

${LANGUAGE_INSTRUCTIONS[lang]}

CRITICAL for each concept's "imagePrompt":
- Describe the EXACT product visible in the input photo in concrete visual detail (bottle/bar/pouch/watch shape, color, material, cap/texture) placed elegantly beside and partially inside its custom PrintWell ${boxDesc}.
- Specify the exact "${brandLabel}" wordmark stamped on the packaging using ${finishList} on ${matDesc}.
- Make each of the 3 imagePrompts visually distinct in box color harmony, structural opening angle, foil placement, and lighting mood.`;

      const analysisResponse = await withRetry(async () => {
        return await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: body.mimeType,
                  data: cleanBase64,
                },
              },
              { text: analysisPrompt },
            ],
          },
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                productCategory: { type: Type.STRING },
                detectedColors: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                geometryNotes: { type: Type.STRING },
                concepts: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      editionCode: { type: Type.STRING },
                      editionTitle: { type: Type.STRING },
                      tagline: { type: Type.STRING },
                      designRationale: { type: Type.STRING },
                      dimensionsMm: { type: Type.STRING },
                      boardWeight: { type: Type.STRING },
                      finishingSpec: { type: Type.STRING },
                      recommendedPrintRun: { type: Type.STRING },
                      colorPalette: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                      imagePrompt: { type: Type.STRING },
                    },
                    required: [
                      'editionCode',
                      'editionTitle',
                      'tagline',
                      'designRationale',
                      'dimensionsMm',
                      'boardWeight',
                      'finishingSpec',
                      'recommendedPrintRun',
                      'colorPalette',
                      'imagePrompt',
                    ],
                  },
                },
              },
              required: ['productCategory', 'detectedColors', 'geometryNotes', 'concepts'],
            },
          },
        });
      }, 1);

      const rawJson = (analysisResponse.text ?? '').trim();
      const analysis = JSON.parse(rawJson) as AnalysisResult;
      const topThree = (analysis.concepts ?? []).slice(0, 3);

      if (topThree.length === 0) {
        return res.status(502).json({
          error: 'ANALYSIS_EMPTY',
          message: 'Could not generate packaging concepts. Please try again.',
        });
      }

      const renderSettled = await Promise.allSettled(
        topThree.map((concept) =>
          generateStudioRender(ai, concept.imagePrompt, cleanBase64, body.mimeType)
        )
      );

      const enrichedConcepts = topThree.map((concept, idx) => {
        const result = renderSettled[idx];
        if (result.status === 'fulfilled') {
          return {
            ...concept,
            id: `edition-0${idx + 1}`,
            imageUrl: result.value.dataUrl,
            renderModel: result.value.modelUsed,
          };
        }
        return {
          ...concept,
          id: `edition-0${idx + 1}`,
          imageUrl: null,
          renderError:
            result.reason instanceof Error ? result.reason.message : 'Render failed',
        };
      });

      const anyImageSucceeded = enrichedConcepts.some((c) => Boolean(c.imageUrl));
      if (!anyImageSucceeded) {
        return res.status(502).json({
          error: 'RENDER_FAILED',
          message:
            'Image rendering failed on the Gemini image service. Please retry or check your API key quota.',
        });
      }

      return res.json({
        productCategory: analysis.productCategory,
        detectedColors: analysis.detectedColors,
        geometryNotes: analysis.geometryNotes,
        concepts: enrichedConcepts,
      });
    } catch (error: unknown) {
      const errMsg = error instanceof Error ? error.message : String(error);
      const status =
        typeof error === 'object' && error !== null && 'status' in error
          ? Number((error as { status?: number }).status)
          : 500;

      if (errMsg === 'GEMINI_API_KEY_MISSING') {
        return res.status(503).json({
          error: 'API_KEY_MISSING',
          message:
            'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
        });
      }
      if (status === 403 || errMsg.includes('PERMISSION_DENIED') || errMsg.includes('API_KEY_INVALID')) {
        return res.status(403).json({
          error: 'API_KEY_INVALID',
          message:
            'Gemini API key was rejected. Please verify your key in Settings > Secrets.',
        });
      }
      if (status === 429 || errMsg.includes('RESOURCE_EXHAUSTED')) {
        return res.status(429).json({
          error: 'RATE_LIMITED',
          message:
            'API quota reached. Please wait a moment and try again, or upgrade your Gemini API key.',
        });
      }

      console.error('[PrintWell Studio] Generation error:', error);
      return res.status(500).json({
        error: 'GENERATION_FAILED',
        message: 'Packaging generation encountered an error. Please try again.',
      });
    }
  });

  app.post('/api/quote', (req: Request, res: Response) => {
    const { name, company, phone, email, productType, quantity, message, attachedDesignTitle } =
      req.body ?? {};

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({ error: 'INVALID_NAME', message: 'Name is required.' });
    }
    if (!phone || typeof phone !== 'string' || phone.replace(/\D/g, '').length < 9) {
      return res.status(400).json({ error: 'INVALID_PHONE', message: 'Valid phone number is required.' });
    }
    if (email && typeof email === 'string' && email.trim().length > 0) {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email.trim())) {
        return res.status(400).json({ error: 'INVALID_EMAIL', message: 'Invalid email format.' });
      }
    }

    const num = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `PW-2026-${num}`;
    const record: StoredQuote = {
      referenceId,
      receivedAt: new Date().toISOString(),
      name: name.trim(),
      company: typeof company === 'string' ? company.trim() : '',
      phone: phone.trim(),
      email: typeof email === 'string' ? email.trim() : '',
      productType: typeof productType === 'string' ? productType : 'Картонные коробки',
      quantity: typeof quantity === 'string' ? quantity.trim() : '',
      message: typeof message === 'string' ? message.trim() : '',
      attachedDesignTitle:
        typeof attachedDesignTitle === 'string' ? attachedDesignTitle.trim() : undefined,
    };

    recentQuotes.unshift(record);
    if (recentQuotes.length > 50) {
      recentQuotes.pop();
    }

    return res.status(201).json({
      ok: true,
      referenceId: record.referenceId,
      receivedAt: record.receivedAt,
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PrintWell flagship server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start PrintWell server:', err);
  process.exit(1);
});
