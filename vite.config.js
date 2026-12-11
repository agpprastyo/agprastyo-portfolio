import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

function preloadLcpImage() {
  return {
    name: 'preload-lcp-image',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) {
        return html;
      }
      const profileAsset = Object.values(ctx.bundle).find(
        (chunk) =>
          chunk.type === 'asset' &&
          chunk.fileName.includes('profile-') &&
          chunk.fileName.endsWith('.webp')
      );
      if (!profileAsset) {
        return html;
      }
      return {
        html,
        tags: [
          {
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'image',
              href: `/${profileAsset.fileName}`,
              fetchpriority: 'high',
            },
            injectTo: 'head',
          },
        ],
      };
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  plugins: [
    react(),
    preloadLcpImage(),
  ],
})
