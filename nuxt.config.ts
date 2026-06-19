import Aura from '@primevue/themes/aura'
import { definePreset } from '@primevue/themes'

const CustomPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#fdf2e9',
      100: '#fbe5d3',
      200: '#f7cca7',
      300: '#f3b27c',
      400: '#ef9950',
      500: '#e87f24', // Color Hunt Primary Orange
      600: '#d0691b',
      700: '#ad5217',
      800: '#8b4115',
      900: '#713614',
      950: '#3d1b08'
    }
  }
})

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@primevue/nuxt-module',
    '@nuxtjs/tailwindcss'
  ],
  primevue: {
    options: {
      theme: {
        preset: CustomPreset
      }
    }
  },
  css: [
    'primeicons/primeicons.css',
    '~/assets/css/global.css'
  ],
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || 'https://fakestoreapi.com' // Fallback
    }
  }
})

