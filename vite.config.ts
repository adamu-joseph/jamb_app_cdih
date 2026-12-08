// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  vite: {
    plugins: [
      VitePWA({
        registerType: "autoUpdate",
        injectRegister: null,
        outDir: "dist/client",
        includeAssets: ["favicon.ico", "offline.html", "icons/cdih-192.png", "icons/cdih-512.png"],
        manifest: {
          id: "/",
          name: "CDIH JAMB Study",
          short_name: "CDIH Study",
          description: "Free, offline-ready JAMB study resources from Community Digital Innovation Hub.",
          start_url: "/",
          scope: "/",
          display: "standalone",
          background_color: "#f6faf8",
          theme_color: "#175d4d",
          icons: [
            { src: "/icons/cdih-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
            { src: "/icons/cdih-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
            { src: "/icons/cdih-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
          ],
        },
        devOptions: { enabled: false },
        workbox: {
          navigateFallback: null,
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          globPatterns: ["**/*.{js,css,html,ico,png,svg,woff2,webmanifest}"],
          runtimeCaching: [
            {
              urlPattern: ({ request, url }) => request.mode === "navigate" && !url.pathname.startsWith("/~oauth"),
              handler: "NetworkFirst",
            },
          ],
        },
      }),
    ],
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
