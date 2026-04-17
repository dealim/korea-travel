import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#e94560',
      },
      backgroundOpacity: {
        7: '0.07',
        8: '0.08',
        15: '0.15',
      },
    },
  },
  plugins: [],
} satisfies Config
