export interface StylePreset {
  id: string;
  name: string;
  nameEn: string;
  icon: string;
  prompt: string;
  negativePrompt?: string;
  previewColor: string;
}

export const STYLE_PRESETS: StylePreset[] = [
  {
    id: "watercolor",
    name: "水彩风",
    nameEn: "Watercolor",
    icon: "🎨",
    prompt: "watercolor painting, soft transparent color washes, visible brush strokes, wet-on-wet technique, delicate blending, light and airy feel, paper texture visible, flowing pigments, gentle color bleeding, artistic watercolor masterpiece",
    negativePrompt: "photorealistic, sharp edges, digital art, 3D render",
    previewColor: "from-blue-200 to-pink-200",
  },
  {
    id: "oil-painting",
    name: "油画风",
    nameEn: "Oil Painting",
    icon: "🖼️",
    prompt: "oil painting, rich vivid colors, visible impasto texture, classical lighting, dramatic chiaroscuro, gallery-quality masterpiece, thick brushwork, canvas texture, fine art",
    negativePrompt: "flat colors, cartoon, anime, digital, vector",
    previewColor: "from-amber-200 to-orange-300",
  },
  {
    id: "flat-illustration",
    name: "扁平插画",
    nameEn: "Flat Illustration",
    icon: "✏️",
    prompt: "flat illustration, clean vector-like shapes, bold solid colors, minimal shading, modern graphic design, geometric forms, clean lines, professional illustration",
    negativePrompt: "photorealistic, 3D, gradient, texture, realistic shading",
    previewColor: "from-emerald-200 to-teal-300",
  },
  {
    id: "3d-render",
    name: "3D渲染",
    nameEn: "3D Render",
    icon: "🔮",
    prompt: "3D render, photorealistic CGI, volumetric lighting, subsurface scattering, physically-based rendering, glossy reflective surfaces, studio quality, octane render",
    negativePrompt: "flat, 2D, painting, sketch, hand-drawn",
    previewColor: "from-violet-200 to-purple-300",
  },
  {
    id: "anime",
    name: "二次元",
    nameEn: "Anime",
    icon: "🌸",
    prompt: "anime art, Japanese animation aesthetic, vibrant cel-shading, large expressive eyes, clean line art, dynamic composition, Makoto Shinkai inspired, beautiful anime illustration",
    negativePrompt: "photorealistic, 3D render, western cartoon, realistic",
    previewColor: "from-pink-200 to-rose-300",
  },
  {
    id: "chinese-ink",
    name: "国风水墨",
    nameEn: "Chinese Ink",
    icon: "🎋",
    prompt: "traditional Chinese ink painting, ink wash, xuan paper texture, elegant brush calligraphy strokes, monochrome with subtle color accents, zen aesthetic, landscape painting, masterful brushwork",
    negativePrompt: "colorful, bright, digital, photorealistic, western art",
    previewColor: "from-gray-200 to-slate-300",
  },
  {
    id: "pixel-art",
    name: "像素风",
    nameEn: "Pixel Art",
    icon: "👾",
    prompt: "pixel art, retro 16-bit game aesthetic, limited color palette, crisp pixel edges, nostalgic video game vibe, detailed sprite work, dithering, retro gaming art",
    negativePrompt: "photorealistic, smooth, high resolution, anti-aliased, painting",
    previewColor: "from-cyan-200 to-sky-300",
  },
  {
    id: "cyberpunk",
    name: "赛博朋克",
    nameEn: "Cyberpunk",
    icon: "🌃",
    prompt: "cyberpunk, neon-soaked futuristic scene, dark atmospheric mood, electric blue and magenta neon lights, holographic elements, high-tech aesthetic, rain-slicked streets, dystopian sci-fi art",
    negativePrompt: "pastel, natural, bright daylight, countryside, warm colors",
    previewColor: "from-fuchsia-500 to-indigo-600",
  },
  {
    id: "sketch",
    name: "素描",
    nameEn: "Sketch",
    icon: "✍️",
    prompt: "professional pencil sketch, detailed hatching and cross-hatching, graphite on paper texture, realistic shading, fine line work, classical drawing technique, master draftsmanship",
    negativePrompt: "color, painting, digital, photorealistic, anime",
    previewColor: "from-gray-300 to-stone-400",
  },
  {
    id: "low-poly",
    name: "低多边形",
    nameEn: "Low Poly",
    icon: "💎",
    prompt: "low poly 3D art, geometric faceted surfaces, clean polygon edges, modern minimalist 3D, colorful gradient lighting on flat faces, isometric perspective",
    negativePrompt: "organic, smooth, realistic texture, photorealistic, painting",
    previewColor: "from-teal-200 to-emerald-300",
  },
  {
    id: "vintage-poster",
    name: "复古海报",
    nameEn: "Vintage Poster",
    icon: "🎪",
    prompt: "vintage poster, retro mid-century graphic design, aged paper texture, distressed halftone printing, bold typography, warm muted color palette, 1960s advertising aesthetic, screen printing",
    negativePrompt: "modern, digital, photorealistic, 3D, clean minimalist",
    previewColor: "from-yellow-200 to-amber-300",
  },
  {
    id: "minimalism",
    name: "极简主义",
    nameEn: "Minimalism",
    icon: "⬜",
    prompt: "minimalist art, clean lines, ample negative space, simple geometric forms, monochromatic or limited palette, Scandinavian design, elegant simplicity, refined composition",
    negativePrompt: "busy, cluttered, ornate, colorful, complex, detailed",
    previewColor: "from-slate-100 to-zinc-200",
  },
];

export function getStyleById(id: string): StylePreset | undefined {
  return STYLE_PRESETS.find((s) => s.id === id);
}

export function buildStylePrompt(
  styleId: string,
  userPrompt: string,
  strength: number = 80
): string {
  const style = getStyleById(styleId);
  if (!style) return userPrompt;

  const styleWeight = Math.round(strength);

  // Build prompt based on style weight
  let result: string;
  if (styleWeight >= 60) {
    result = `${style.prompt}. ${userPrompt}. High style fidelity, consistent artistic quality.`;
  } else {
    const truncated = style.prompt.length > 60
      ? style.prompt.substring(0, 60).replace(/\s+\S*$/, "")
      : style.prompt;
    result = `${userPrompt}. With subtle ${truncated}... influence.`;
  }

  // Append negative prompt if available
  if (style.negativePrompt) {
    result += ` Avoid: ${style.negativePrompt}.`;
  }

  return result;
}

/** Get just the negative prompt for a style (for APIs that support it separately) */
export function getNegativePrompt(styleId: string): string {
  const style = getStyleById(styleId);
  return style?.negativePrompt || "";
}
