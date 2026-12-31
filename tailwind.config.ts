import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin' // ✅ IMPORTANTE

const config: Config = {
  content: [
    './src/**/*.{astro,ts,tsx,md}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // Las dos fuentes se declaran en src/styles/fonts.css
        azeret: ['"Azeret Mono"', '"Azeret Mono Fallback"'],
        xanh: ['"Xanh Mono"', '"Xanh Mono Fallback"'],
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities }) {
      const newUtilities = {
        '.no-scrollbar::-webkit-scrollbar': {
          display: 'none',
        },
        '.no-scrollbar': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
        },
      }
      addUtilities(newUtilities)
    }),
  ],
}

export default config
