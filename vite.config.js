import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createMissingAssetDataUri } from './src/utils/missingAsset.js'

const ASSET_EXT_RE = /\.(webp|png|jpe?g|svg|gif|avif|bmp|ico|mp4|webm|ogg|mp3|wav|pdf)$/i;
const STYLE_IMPORTER_RE = /\.(css|scss|sass|less|styl|postcss)(\?|$)/i;
const MISSING_ASSET_PREFIX = '\0missing-asset:';

/**
 * Vite plugin that intercepts unresolved asset imports (e.g. missing photos)
 * and resolves them to a placeholder SVG data URI instead of crashing the build.
 */
function missingAssetFallbackPlugin() {
  return {
    name: 'missing-asset-fallback',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      if (
        !importer ||
        STYLE_IMPORTER_RE.test(importer) ||
        source.startsWith('\0') ||
        /^(https?:|data:|\/\/)/.test(source)
      ) {
        return null;
      }

      const cleanSource = source.split('?')[0].split('#')[0];
      if (!ASSET_EXT_RE.test(cleanSource)) {
        return null;
      }

      const resolved = await this.resolve(source, importer, {
        ...options,
        skipSelf: true,
      });

      if (resolved) {
        return null;
      }

      const filename = path.basename(cleanSource);
      console.warn(`[missing-asset-fallback] Missing asset "${source}" imported from "${importer}"`);
      return `${MISSING_ASSET_PREFIX}${encodeURIComponent(filename)}`;
    },
    load(id) {
      if (!id.startsWith(MISSING_ASSET_PREFIX)) {
        return null;
      }

      const filename = decodeURIComponent(id.slice(MISSING_ASSET_PREFIX.length));
      const dataUri = createMissingAssetDataUri(filename);
      return `export default ${JSON.stringify(dataUri)};`;
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), missingAssetFallbackPlugin()],
  base: "/",
});
