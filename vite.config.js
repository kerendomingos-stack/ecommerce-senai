import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'img/*.png', 'img/*.avif'],
      manifest: {
        name: 'Sport Center',
        short_name: 'Sport Center',
        description: 'Loja virtual Sport Center',
        theme_color: '#0f172a',
        background_color: '#0f172a',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          {
            "src": "/img/android-chrome-192x192.png",
             "sizes": "192x192",
            "type": "image/png"
          },
          {
            "src": "/img/android-chrome-512x512.png",
            "sizes": "512x512",
            "type": "image/png"
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,avif,ico}'],
      },
    }),
  ],
})
