export interface ImageGenerationResult {
  url: string;
  provider: string;
}

export interface ImageProviderConfig {
  size?: string;
  [key: string]: unknown;
}

export interface ImageProvider {
  readonly name: string;
  readonly id: string;
  isConfigured(): boolean;
  generate(opts: GenerateImageOpts): Promise<string>;
}

export type GenerateImageOpts = {
  prompt: string;
  stylePrompt: string;
  sketchBase64?: string;
  size?: string;
};

const registry: Map<string, ImageProvider> = new Map();

export function registerProvider(provider: ImageProvider): void {
  registry.set(provider.id, provider);
}

export function getProvider(id: string): ImageProvider | undefined {
  return registry.get(id);
}

export function getConfiguredProvider(): ImageProvider | undefined {
  for (const provider of registry.values()) {
    if (provider.isConfigured()) return provider;
  }
  return undefined;
}

export function getAllProviders(): ImageProvider[] {
  return Array.from(registry.values());
}

export async function generateImage(opts: GenerateImageOpts): Promise<string> {
  const explicitProvider = process.env.IMAGE_PROVIDER || "";
  const hasSketch = !!opts.sketchBase64;

  let provider: ImageProvider | undefined;

  if (explicitProvider) {
    // User explicitly configured a provider via env
    provider = getProvider(explicitProvider);
  } else if (hasSketch) {
    // Smart routing: prefer img2img providers when sketch is provided
    // Priority: wanx (real img2img) > stability (real img2img) > cogview (text relay)
    provider =
      getProvider("wanx")?.isConfigured()
        ? getProvider("wanx")
        : getProvider("stability")?.isConfigured()
          ? getProvider("stability")
          : getConfiguredProvider();
  } else {
    // No sketch: use first configured provider (cogview by default)
    provider = getConfiguredProvider();
  }

  if (!provider) {
    throw new Error(
      explicitProvider
        ? `Image provider "${explicitProvider}" is not configured`
        : "No image provider is configured"
    );
  }

  console.log(`[generateImage] Using provider: ${provider.name} (hasSketch: ${hasSketch})`);
  return provider.generate(opts);
}