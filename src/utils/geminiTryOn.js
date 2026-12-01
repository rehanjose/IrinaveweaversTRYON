/**
 * Irinave Weavers — Gemini Photorealistic Virtual Try-On Engine
 * Sends BOTH the customer's captured photo AND the selected Irinave handloom garment image
 * to Google Gemini's native image generation API (`gemini-2.5-flash-image`), with strict
 * identity, face, body-shape, and background preservation rules.
 */

const STORAGE_KEY_API = 'irinave_gemini_api_key';
const STORAGE_KEY_MODEL = 'irinave_gemini_model';

export const GEMINI_TRYON_MODELS = [
  {
    id: 'gemini-2.5-flash-image',
    label: 'Gemini 2.5 Flash Image (Fast • Recommended)',
  },
  {
    id: 'gemini-3.1-flash-image',
    label: 'Gemini 3.1 Flash Image (Latest)',
  },
  {
    id: 'gemini-3-pro-image',
    label: 'Gemini 3 Pro Image (Highest Detail)',
  },
];

export function getSavedApiKey() {
  const envKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (envKey && envKey.trim()) return envKey.trim();
  try {
    return (localStorage.getItem(STORAGE_KEY_API) || '').trim();
  } catch {
    return '';
  }
}

export function isHostedProduction() {
  return import.meta.env.PROD;
}

export function saveApiKey(key) {
  try {
    if (key && key.trim()) {
      localStorage.setItem(STORAGE_KEY_API, key.trim());
    } else {
      localStorage.removeItem(STORAGE_KEY_API);
    }
  } catch {
    // ignore storage errors
  }
}

export function getSavedModel() {
  try {
    return localStorage.getItem(STORAGE_KEY_MODEL) || 'gemini-2.5-flash-image';
  } catch {
    return 'gemini-2.5-flash-image';
  }
}

export function saveModel(modelId) {
  try {
    localStorage.setItem(STORAGE_KEY_MODEL, modelId);
  } catch {
    // ignore
  }
}

/**
 * Converts any image URL or data URL into a clean { mimeType, base64 } pair
 * resized to at most maxDim px so Gemini receives razor-sharp input with fast upload.
 */
async function imageToBase64(src, maxDim = 1280, flipHorizontal = false) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        if (flipHorizontal) {
          ctx.translate(w, 0);
          ctx.scale(-1, 1);
        }
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
        const base64 = dataUrl.split(',')[1];
        resolve({ mimeType: 'image/jpeg', base64, width: w, height: h });
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error('Failed to load image for virtual try-on.'));
    img.src = src;
  });
}

function buildTryOnPrompt(product, drapeStyle = 'standard', mirrored = false) {
  const baseRules = `You are a precision virtual try-on photography system for Irinav Weavers (a traditional Kerala handloom cooperative).
Image 1 is the real photo of the customer standing in front of our exhibition kiosk.
Image 2 is the exact Irinav Weavers handloom garment to put on the customer: "${product.name}" (${product.weave}).

STRICT IDENTITY & REALISM RULES (NON-NEGOTIABLE):
1. PRESERVE THE EXACT PERSON from Image 1: keep their exact face, facial features, skin tone, hair, beard/glasses, expression, age, body shape, proportions, weight, height, posture, arms, hands, and fingers 100% unchanged. Do NOT beautify, slim, reshape, smooth skin, or alter the person's identity in any way.
2. PRESERVE THE EXACT BACKGROUND, camera angle, framing, and natural room lighting from Image 1.
3. Match the garment's lighting, shadows, natural cotton wrinkles, and ambient color temperature seamlessly to the environment in Image 1 so it looks like a real unedited photograph.
4. Faithfully reproduce the exact handwoven cotton texture, color palette, weave stripes, and kasavu/kara border pattern from Image 2 — do not invent extra patterns or alter the garment's colors.`;

  if (product.category === 'mundu') {
    const foldInstruction =
      drapeStyle === 'folded'
        ? 'Wrap the Kerala handloom mundu cleanly around the waist and fold it upward in the traditional casual Kerala half-folded style ("madakki kuthal") ending neatly around knee height, keeping the woven gold/kara border clearly visible along the bottom fold.'
        : 'Wrap the Kerala handloom mundu cleanly around the waist in the traditional full-length straight Kerala style extending smoothly down to the ankles, with natural vertical handloom cotton pleats and the exact woven kasavu/kara border running horizontally near the bottom hem.';

    const sideInstruction = mirrored
      ? 'Wrap and tuck the mundu toward the RIGHT-TO-LEFT / opposite cultural wrap orientation exactly as oriented in Image 2, keeping the vertical edge stripe/overlap on the mirrored side shown in Image 2.'
      : 'Wrap and tuck the mundu in the orientation shown in Image 2.';

    return `${baseRules}

GARMENT DRAPING INSTRUCTIONS (KERALA MUNDU — LOWER BODY ONLY):
- Replace ONLY the customer's lower-body clothing (pants, jeans, trousers, shorts, or skirt) with the exact Kerala handloom mundu shown in Image 2.
- ${foldInstruction}
- ${sideInstruction}
- KEEP the customer's existing upper-body shirt/top/t-shirt, face, arms, hands, and shoes/feet from Image 1 completely untouched.
- Ensure realistic waist tuck where the shirt meets the mundu waistband. Output a single photorealistic image.`;
  }

  if (product.category === 'saree') {
    const palluSide = mirrored
      ? 'Drape the diagonal pallu sweeping across the torso and over the RIGHT shoulder (mirrored cultural draping style, matching the exact orientation of Image 2).'
      : 'Drape the diagonal pallu sweeping gracefully across the torso and over the LEFT shoulder (matching the exact orientation of Image 2).';

    return `${baseRules}

GARMENT DRAPING INSTRUCTIONS (TRADITIONAL KERALA HANDLOOM SAREE — FULL DRAPE):
- Dress the customer from Image 1 in the exact traditional Kerala handloom saree shown in Image 2.
- Drape the saree authentically: matching fitted handloom blouse at the shoulders/sleeves, neat tucked front pleats at the waist falling smoothly to the floor/ankles.
- ${palluSide}
- Follow the customer's exact natural body shape, shoulder width, and posture from Image 1 without altering their proportions.
- Keep their face, neck, hair, jewelry, hands, and the entire background from Image 1 100% identical. Output a single photorealistic image.`;
  }

  // Default: Handloom Shirt
  return `${baseRules}

GARMENT DRAPING INSTRUCTIONS (HANDLOOM SHIRT — UPPER BODY ONLY):
- Replace ONLY the customer's upper-body top/shirt/t-shirt with the exact Kerala handloom shirt shown in Image 2.
- Preserve the exact collar style, button placket, sleeve length, handwoven slub cotton texture, and color from Image 2.
- Fit the shirt naturally over the customer's exact shoulders, chest, torso, and arms from Image 1 with realistic fabric folds.
- KEEP the customer's existing lower-body clothing (pants/mundu/jeans/skirt), face, neck, hands, and background from Image 1 completely untouched. Output a single photorealistic image.`;
}

export async function generateVirtualTryOn({
  personDataUrl,
  product,
  drapeStyle = 'standard',
  mirrored = false,
  apiKey,
  preferredModel,
  onStatus,
}) {
  const key = (apiKey || getSavedApiKey()).trim();
  const useServerless = import.meta.env.PROD;
  if (!key && !useServerless) {
    throw new Error('MISSING_API_KEY');
  }

  const shouldMirror = mirrored && (product.category === 'mundu' || product.category === 'saree');

  onStatus?.('Preparing your photo and handloom garment...');
  const [personImg, garmentImg] = await Promise.all([
    imageToBase64(personDataUrl, 1280, false),
    imageToBase64(product.frontUrl || product.src, 1024, shouldMirror),
  ]);

  const prompt = buildTryOnPrompt(product, drapeStyle, shouldMirror);

  // Determine aspect ratio closest to the captured photo
  const ratio = personImg.width / Math.max(1, personImg.height);
  const aspectRatio = ratio < 0.85 ? '3:4' : ratio > 1.2 ? '4:3' : '1:1';

  const selectedModel = preferredModel || getSavedModel();
  const modelQueue = [
    selectedModel,
    ...GEMINI_TRYON_MODELS.map((m) => m.id).filter((id) => id !== selectedModel),
  ];

  let lastError = null;

  for (let i = 0; i < modelQueue.length; i++) {
    const modelId = modelQueue[i];
    onStatus?.(
      i === 0
        ? `Draping ${product.name} with Gemini AI...`
        : `Retrying with ${modelId}...`
    );

    const payload = {
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: personImg.mimeType,
                data: personImg.base64,
              },
            },
            {
              inlineData: {
                mimeType: garmentImg.mimeType,
                data: garmentImg.base64,
              },
            },
          ],
        },
      ],
      generationConfig: {
        responseModalities: ['TEXT', 'IMAGE'],
        imageConfig: {
          aspectRatio,
        },
      },
    };

    try {
      const response = useServerless
        ? await fetch('/api/tryon', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              modelId,
              payload,
              clientApiKey: key || undefined,
            }),
          })
        : await fetch(
            `/api/gemini/v1beta/models/${encodeURIComponent(
              modelId
            )}:generateContent?key=${encodeURIComponent(key)}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload),
            }
          );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const msg = data?.error?.message || `HTTP ${response.status}`;
        if (msg === 'MISSING_API_KEY') {
          throw new Error('MISSING_API_KEY');
        }
        if (response.status === 401 || response.status === 403) {
          throw new Error(`Invalid or unauthorized Gemini API key: ${msg}`);
        }
        lastError = new Error(`${modelId}: ${msg}`);
        continue;
      }

      const parts = data?.candidates?.[0]?.content?.parts || [];
      const imgPart = parts.find((p) => p.inlineData?.data || p.inline_data?.data);

      if (imgPart) {
        const raw = imgPart.inlineData || imgPart.inline_data;
        const mime = raw.mimeType || raw.mime_type || 'image/png';
        return {
          imageUrl: `data:${mime};base64,${raw.data}`,
          modelUsed: modelId,
        };
      }

      const textFallback = parts.map((p) => p.text).filter(Boolean).join(' ').trim();
      lastError = new Error(
        textFallback
          ? `Model returned text instead of an image: ${textFallback.slice(0, 180)}`
          : 'No image was returned by Gemini. Please try again.'
      );
    } catch (err) {
      if (err.message.includes('Invalid or unauthorized')) {
        throw err;
      }
      lastError = err;
    }
  }

  throw lastError || new Error('Virtual try-on generation failed. Please try again.');
}
