import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/PWA_APP/',
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      devOptions: {
        enabled: true,
      },
      includeAssets: ["favicon.png", "favicon.svg"],
      workbox: {
        navigateFallback: "/PWA_APP/index.html",
        globPatterns: ["**/*.{js,css,html,ico,png,svg,jpg}"],
      },
      manifest: {
        name: "First PWA",
        short_name: "FPWA",
        description: "App React+Vite PWA",
        id: "/PWA_APP/",
        scope: "/PWA_APP/",
        start_url: "/PWA_APP/",
        display: "standalone",
        background_color: "#fff",
        theme_color: "#228be6",
        screenshots: [
          {
            src: "/PWA_APP/screenshots/screenshot-wide.png",
            sizes: "1280x720",
            type: "image/png",
            form_factor: "wide",
          },
          {
            src: "/PWA_APP/screenshots/screenshot-narrow.png",
            sizes: "720x1280",
            type: "image/png",
            form_factor: "narrow",
          },
        ],
        icons: [
          {
            src: "/PWA_APP/icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/PWA_APP/icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/PWA_APP/icons/icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
    }),
  ]
})
