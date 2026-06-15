import { registerProvider } from "./index";

const WANX_BASE_URL =
  process.env.WANX_BASE_URL ||
  "https://dashscope.aliyuncs.com/api/v1/services/aigc/multimodal-generation/generation";

const WANX_MODEL = process.env.WANX_MODEL || "wan2.7-image-pro";

interface WanxResponse {
  output: {
    choices: {
      finish_reason: string;
      message: {
        content: { image: string; type: string }[];
        role: string;
      };
    }[];
    finished: boolean;
    task_status?: string;
    request_id: string;
  };
  usage: {
    image_count: number;
    total_tokens: number;
  };
}

/**
 * Convert size string like "1024x1024" to Wanx-compatible format.
 * Wanx supports 1K, 2K, 4K specs or explicit pixel values.
 */
function toWanxSize(size: string, hasImage: boolean): string | Record<string, number> {
  // If image input, output keeps input aspect ratio → just use spec
  if (hasImage) {
    const [w, h] = size.split("x").map(Number);
    const totalPixels = w * h;
    if (totalPixels <= 1024 * 1024) return "1K";
    if (totalPixels <= 2048 * 2048) return "2K";
    return "2K"; // image editing caps at 2K
  }
  // Text-only: use explicit pixels for flexibility
  const [w, h] = size.split("x").map(Number);
  return { width: w, height: h };
}

registerProvider({
  name: "阿里万相",
  id: "wanx",
  isConfigured() {
    return !!process.env.DASHSCOPE_API_KEY;
  },
  async generate(opts) {
    const { prompt, stylePrompt, sketchBase64, size = "1024x1024" } = opts;

    const fullPrompt = stylePrompt
      ? `${stylePrompt}. ${prompt || ""}. Professional quality, highly detailed.`
      : prompt || "a beautiful artwork, professional quality";

    const apiKey = process.env.DASHSCOPE_API_KEY!;

    // Build content array
    const content: { text?: string; image?: string }[] = [{ text: fullPrompt }];

    // If sketch provided → image editing (real img2img)
    if (sketchBase64) {
      // Ensure data URI format for Wanx API
      const imageInput = sketchBase64.startsWith("data:")
        ? sketchBase64
        : `data:image/png;base64,${sketchBase64}`;
      content.unshift({ image: imageInput });
    }

    const hasImage = !!sketchBase64;
    const wanxSize = toWanxSize(size, hasImage);

    const requestBody: Record<string, unknown> = {
      model: WANX_MODEL,
      input: {
        messages: [
          {
            role: "user",
            content,
          },
        ],
      },
      parameters: {
        size: wanxSize,
        n: 1,
        watermark: false,
      },
    };

    const res = await fetch(WANX_BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(requestBody),
    });

    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Wanx API error ${res.status}: ${body}`);
    }

    const data: WanxResponse = await res.json();

    if (!data.output?.choices?.length) {
      const errMsg =
        data.output?.task_status === "FAILED"
          ? "Wanx task failed"
          : "Wanx returned no results";
      throw new Error(errMsg);
    }

    const messageContent = data.output.choices[0].message.content;
    const imageItem = messageContent.find((c) => c.type === "image");

    if (!imageItem?.image) {
      throw new Error("Wanx returned no image in response");
    }

    return imageItem.image;
  },
});
