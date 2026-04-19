// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', 'nuxt-qrcode'],

  devtools: {
    enabled: true,
  },

  css: ['~/assets/css/main.css'],

  // Hide source maps in production
  sourcemap: {
    client: process.env.NODE_ENV === 'development' ? true : 'hidden',
  },
  compatibilityDate: '2025-01-15',

  vite: {
    optimizeDeps: {
      include: ['zod', '@vueuse/core'],
    },
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs',
      },
    },
  },
})
