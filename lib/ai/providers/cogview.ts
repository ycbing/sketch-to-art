import { registerProvider } from "./index";

const GLM_BASE_URL = process.env.GLM_BASE_URL || "https://open.bigmodel.cn/api/paas/v4";

interface CogViewResponse {
  id: string;
  created: number;
  data: { url: string }[];
}

/**
 * Use GLM-4V vision model to describe the sketch,
 * enabling real img2img by passing the description into the generation prompt.
 */
async function describeSketch(sketchBase64: string): Promise<string> {
  const res = await fetch(`${GLM_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GLM_API_KEY}`,
    },
    body: JSON.stringify({
      model: "glm-4v",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image_url",
              image_url: { url: sketchBase64 },
            },
            {
              type: "text",
              text: `You are an expert art analyst. Describe this sketch in precise, structured detail in English. Your description will be used to recreate this EXACT composition as a finished artwork.

Structure your response as:
1. COMPOSITION: Overall layout (horizontal/vertical/symmetric/asymmetric), perspective, focal point
2. ELEMENTS: List each object/figure with:
   - What it is
   - Position (use grid system: top-left, center, bottom-right, etc.)
   - Relative size (large/medium/small, percentage of canvas)
   - Shape and orientation
3. SPATIAL RELATIONS: How elements relate to each other (above, beside, overlapping, etc.)
4. DETAILS: Text, arrows, patterns, shading, lines
5. NEGATIVE SPACE: Empty areas and their purpose

Be extremely precise about positions and proportions. 200 words max. Output ONLY the description, no preamble.`,
            },
          ],
        },
      ],
      max_tokens: 600,
      temperature: 0.2,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GLM-4V vision error ${res.status}: ${body}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}

registerProvider({
  name: "智谱 CogView",
  id: "cogview",
  isConfigured() {
    return !!process.env.GLM_API_KEY;
  },
  async generate(opts) {
    const { prompt, stylePrompt, sketchBase64, size = "1024x1024" } = opts;

    let sketchDescription = "";
    if (sketchBase64) {
      try {
        sketchDescription = await describeSketch(sketchBase64);
      } catch (e) {
        console.error("Sketch description failed, falling back to text-only:", e);
      }
    }

    const sketchContext = sketchDescription
      ? `Based on this sketch description: "${sketchDescription}"\n\nIMPORTANT: Create an artwork that EXACTLY follows this composition. The position, size, and arrangement of elements must match the original sketch description exactly. Do NOT change the layout, do NOT add new major elements, and do NOT remove any elements.`
      : "";

    const fullPrompt = sketchBase64
      ? `${sketchContext}\n\nRender this composition in the following art style: ${stylePrompt}. ${prompt || ""}. Professional quality, detailed rendering, masterpiece.`.trim()
      : `${stylePrompt}. ${prompt || ""}. Professional quality, detailed rendering, masterpiece.`;

    // Support quality parameter for newer models
    const model = process.env.IMAGE_MODEL || "cogview-4";
    const quality = model.startsWith("cogview-3") ? undefined : "hd";

    const body: Record<string, unknown> = {
      model,
      prompt: fullPrompt,
      size,
      watermark_enabled: false,
    };
    if (quality) body.quality = quality;

    const res = await fetch(`${GLM_BASE_URL}/images/generations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GLM_API_KEY}`,
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const body = await res.text();
      throw new Error(`CogView API error ${res.status}: ${body}`);
    }

    const data: CogViewResponse = await res.json();
    if (!data.data?.length || !data.data[0].url) {
      throw new Error("CogView returned no image URL");
    }

    return data.data[0].url;
  },
});